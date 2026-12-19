const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = "http://127.0.0.1:8080/";
async function verifyIsolation(p) {
  // Use the existing catalog as a host without its own global resets.
  await p.goto(url);
  const result = await p.evaluate(() => {
    document.querySelector('link[href="catalog.css"]').disabled = true;
    const library = document.querySelector('link[href="system.css"]');
    const host = document.createElement("section");
    host.dataset.brand = "forma";
    host.dataset.mode = "light";
    host.innerHTML =
      '<h1>Host</h1><a href="#">Link</a><p>Text</p><button class="v-btn">Test</button><input><textarea></textarea><select></select><svg></svg><dialog></dialog><div class="v-card"></div>';
    document.body.prepend(host);
    host.querySelector("button").focus();
    function snapshot() {
      return [
        document.documentElement,
        document.body,
        host,
        ...host.children,
      ].map((el) => {
        const css = getComputedStyle(el);
        return Object.fromEntries(
          [...css]
            .filter(
              (k) =>
                ![
                  "height",
                  "block-size",
                  "perspective-origin",
                  "transform-origin",
                ].includes(k),
            )
            .map((k) => [k, css.getPropertyValue(k)]),
        );
      });
    }
    const inside = () =>
      getComputedStyle(document.querySelector(".preview .v-btn"))
        .backgroundColor;
    library.disabled = true;
    const before = snapshot(),
      plain = inside();
    library.disabled = false;
    const after = snapshot();
    const changed = after.flatMap((styles, i) =>
      Object.keys(styles)
        .filter((k) => styles[k] !== before[i][k])
        .map((k) => i + ":" + k),
    );
    return { changed, styled: inside() !== plain };
  });
  assert.deepEqual(result, { changed: [], styled: true });
}
async function verifyCopy(p) {
  await p.selectOption(".picker select", "luma");
  await p.click("#mode");
  await p.locator(".source").first().click();
  const html = await p.textContent("#content pre");
  assert.match(html, /data-brand="luma" data-mode="light"/);
  await p.click("#content button");
  await p.waitForFunction(
    () =>
      document
        .querySelector("#content button")
        .textContent.includes("Hotovo") || getSelection().toString().length > 0,
  );
  if (await p.evaluate(() => getSelection().toString().length > 0))
    await p.keyboard.press("Control+c");
  await p.keyboard.press("Escape");
  const paste = async () => {
    await p.evaluate(() =>
      document.body.prepend(document.createElement("textarea")),
    );
    await p.focus("body > textarea");
    await p.keyboard.press("Control+v");
    assert.equal(await p.inputValue("body > textarea"), html);
    await p.evaluate(() => document.querySelector("body > textarea").remove());
  };
  await paste();
  for (const unavailable of [true, false]) {
    await p.evaluate(() => {
      const input = document.createElement("textarea");
      input.value = "reset";
      document.body.append(input);
      input.select();
    });
    await p.keyboard.press("Control+c");
    await p.evaluate(() => document.querySelector("body > textarea").remove());
    await p.evaluate(
      (missing) =>
        Object.defineProperty(navigator, "clipboard", {
          configurable: true,
          value: missing
            ? undefined
            : {
                writeText: () =>
                  Promise.reject(new DOMException("Denied", "NotAllowedError")),
              },
        }),
      unavailable,
    );
    if (unavailable) await p.locator("[data-copy]").first().click();
    else {
      await p.locator(".source").first().click();
      await p.click("#content button");
    }
    await p.getByText(/Ctrl\+C/).waitFor();
    assert.equal(await p.evaluate(() => getSelection().toString()), html);
    await p.keyboard.press("Control+c");
    await p.keyboard.press("Escape");
    await paste();
  }
}
async function test() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const p = await browser.newPage({
      permissions: ["clipboard-read", "clipboard-write"],
    });
    p.setDefaultTimeout(3500);
    const errors = [];
    p.on("pageerror", (err) => errors.push(err.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    async function verify(width, name) {
      await p.evaluate(() => document.fonts.ready);
      const overflow = await p.evaluate(() =>
        [
          document.documentElement,
          ...document.querySelectorAll(
            ".preview,.v-hero,.v-block,.v-card:not(.v-table),.v-chart,.v-days",
          ),
        ]
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.className || "root"),
      );
      assert.deepEqual(overflow, [], name + " " + width + " " + overflow);
    }
    async function audit() {
      if (!(await p.evaluate(() => !!window.axe)))
        await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
      const issues = await p.evaluate(async () =>
        (
          await axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
            },
          })
        ).violations.map((v) => [
          v.id,
          v.nodes.slice(0, 3).map((n) => n.target),
        ]),
      );
      if (issues.length) errors.push([p.url(), issues]);
    }
    await verifyIsolation(p);
    await p.goto(url);
    await verifyCopy(p);
    console.log("CSS isolation and HTTP copy OK");
    const file = require("node:url").pathToFileURL(
      require("node:path").resolve("index.html"),
    ).href;
    let fileBlocked = false;
    try {
      await p.goto(file);
    } catch (error) {
      if (!error.message.includes("ERR_BLOCKED_BY_ADMINISTRATOR")) throw error;
      fileBlocked = true;
      console.warn("SKIP file:// blocked by browser policy");
    }
    if (!fileBlocked) {
      await verifyCopy(p);
      console.log("file copy OK");
    }
    for (const width of [360, 768, 1440]) {
      await p.setViewportSize({ width, height: width === 360 ? 800 : 1000 });
      for (const name of ["web", "dashboard", "index"]) {
        await p.goto(url + name + ".html");
        await verify(width, name);
        await p.screenshot({
          path: "docs/" + name + "-" + width + ".jpg",
          quality: 90,
          fullPage: true,
        });
        if (width === 1440) await audit();
        if (name === "dashboard") {
          await p.selectOption("[data-filter]", "Hotovo");
          assert.equal(await p.locator("tbody tr:visible").count(), 1);
          const month = await p.textContent("[data-calendar] b");
          await p.click('[data-step="1"]');
          assert.notEqual(await p.textContent("[data-calendar] b"), month);
          await p.click('[data-day="15"]');
          assert.match(await p.textContent("[role=status]"), /15/);
        }
        if (name === "web") {
          if (width === 360) await p.click("summary");
          await p.locator('header a[href$="#contact"]:visible').first().click();
          await p.fill("input", "test@example.cz");
          await p.fill("textarea", "Test zprávy");
          await p.click("form button");
          assert.match(await p.textContent("[role=status]"), /platný/);
        }
      }
      for (const file of ["logo.svg", "logo-light.svg"]) {
        const logo = p.locator(".brand img");
        assert.equal(await logo.getAttribute("src"), "assets/official/" + file);
        await logo.evaluate((img) => img.decode());
        await p.click("#mode");
      }
      if (width < 1050) {
        await p.click("#open");
        await p.keyboard.press("Escape");
        assert.equal(await p.locator("aside").isVisible(), false);
      }
      await p.click("[data-action=contact]");
      await p.waitForSelector("dialog[open] form");
      await p.keyboard.press("Escape");
      await p.locator("[data-copy]").first().click();
      assert.match(
        await p.evaluate(() => navigator.clipboard.readText()),
        /v-wave/,
      );
      await p.locator(".source").first().click();
      assert.match(await p.textContent("pre"), /v-wave/);
      await p.keyboard.press("Escape");
      if (width === 1440) {
        await p.locator('[data-width="360px"]').first().click();
        assert.equal(
          (await p.locator(".preview").first().boundingBox()).width,
          360,
        );
      }
      await p.keyboard.press("Control+k");
      await p.fill("input[type=search]", "kalendar");
      await p.click("#content a");
      await p.waitForSelector("[data-calendar]");
      const keys = await p
        .locator('aside nav a[href^="#"]')
        .evaluateAll((a) => a.map((el) => el.hash));
      assert.equal(keys.length, 12);
      for (const hash of keys) {
        await p.goto(url + "index.html" + hash);
        await p.waitForSelector('aside a[aria-current][href="' + hash + '"]', {
          state: "attached",
        });
        for (const theme of ["vektora", "forma", "luma"]) {
          await p.selectOption(".picker select", theme);
          for (let i = 0; i < 2; i++) {
            await verify(width, hash + theme);
            if (width === 1440 && theme === "vektora") await audit();
            await p.evaluate(() => document.querySelector("#mode").click());
          }
        }
      }
      console.log(width, "OK");
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
test().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
