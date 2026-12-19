const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = "http://127.0.0.1:8080/";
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
