const root = document.documentElement;
const page = root.dataset.page;
const $ = (s) => document.querySelector(s);
const tool = (i, text, attr = "") =>
  `<button class="tool" aria-label="${text}" title="${text}" ${attr}>${icon(i)}</button>`;
const back = '<a class="back" href="index.html">← Katalog komponent</a>';
if (page === "web") {
  document.title = "Forma · Architektonický ateliér";
  document.body.innerHTML = `<div class="vk" data-brand="forma" data-mode="light">${back}${header}<main>${split}<section class="v-block" id="services">${label("Naše služby")}<h2 class="v-heading">Od studie po realizaci</h2>${services}</section><section class="v-block" id="projects">${label("Portfolio")}<h2 class="v-heading">Vybrané stavby</h2>${portfolio}${quote}</section><section class="v-block v-split" id="contact"><div>${label("Kontakt")}<h2 class="v-heading">Řekněte nám o svém projektu.</h2><p>Úvodní konzultace · Praha a online</p></div>${contact}</section></main>${footer}</div>`;
  if (location.hash)
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
} else if (page === "dashboard") {
  document.title = "Luma · Přehled";
  document.body.innerHTML = `<div class="vk" data-brand="luma" data-mode="dark"><header class="v-bar"><b class="v-brand">◈ Luma</b>${back}</header><main class="v-block v-stack"><div><h1>Přehled studia</h1><p>${demo}</p></div>${metrics}<div class="v-split">${chart}${calendar}</div>${table}</main></div>`;
  initCalendars();
} else {
  const nav = categories
    .map(([i, title]) => `<a href="#${i}">${icon(i)}${title}</a>`)
    .join("");
  const brand = `<a class="brand" href="#panels-top-left"><img src="assets/official/logo.svg" alt="VEKTORA"><small>v1.0</small></a>`;
  document.body.innerHTML = `<aside>${brand}<nav><h2>Komponenty</h2>${nav}<h2>Ukázkové stránky</h2><a href="web.html">${icon("globe")} Zákaznický web ${icon("arrow-up-right")}</a><a href="dashboard.html">${icon("layout-grid")} Administrace ${icon("arrow-up-right")}</a></nav><button id="guide">${icon("book-open")} Dokumentace</button></aside><div class="shade"></div>
<div class="shell"><header class="top">${tool("menu", "Navigace", 'id="open"')}<div class="crumb">${icon("layers")} Komponenty ${icon("chevron-right")} <b></b></div><div class="tools"><button id="search">${icon("search")}<span>Hledat komponenty</span><kbd>Ctrl K</kbd></button>${tool("sun", "Změnit režim", 'id="mode"')}</div></header>
<main id="catalog"></main></div><dialog class="vk" id="modal"><div class="v-row"><h2></h2>${tool("x", "Zavřít", 'id="close"')}</div><div id="content"></div></dialog>`;
  let brandName = "vektora",
    mode = "dark";
  const modal = $("#modal");
  function show(title, html) {
    modal.querySelector("h2").textContent = title;
    $("#content").innerHTML = html;
    if (!modal.open) modal.showModal();
  }
  $("#close").onclick = () => modal.close();
  $("#guide").onclick = () =>
    show(
      "Dokumentace",
      "<p>Vyberte kategorii a vizuální identitu. Ikonami zařízení změníte šířku ukázky. Tlačítko Kód otevře dokumentaci varianty a její HTML.</p><p>Připojte system.css a složku assets. Pro interakce připojte postupně icons.js, components.js a interactions.js. Podrobnosti najdete v docs/usage.md v repozitáři.</p>",
    );
  function search() {
    show(
      "Hledat komponenty",
      '<input autofocus type="search" aria-label="Název komponenty" placeholder="Např. kalendář"><nav></nav>',
    );
    const input = $("#content input");
    input.focus();
    input.oninput = () => {
      const norm = (t) =>
        t
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
      $("#content nav").innerHTML =
        categories
          .filter(([, title, , items]) =>
            norm(title + " " + items.map((a) => a[0]).join(" ")).includes(
              norm(input.value),
            ),
          )
          .map(([i, title]) => `<a href="#${i}">${icon(i)}${title}</a>`)
          .join("") || "Nic nenalezeno";
    };
    input.oninput();
  }
  $("#search").onclick = search;
  function sidebar(open) {
    document.body.classList.toggle("opened", open);
    $(".shell").inert = open;
    if (open) $("aside a").focus();
  }
  $("#open").onclick = () => sidebar(true);
  $(".shade").onclick = () => sidebar(false);
  document.addEventListener("keydown", (e) => {
    if (
      (e.ctrlKey || e.metaKey) &&
      e.key.toLowerCase() === "k" &&
      !$("dialog[open]")
    ) {
      e.preventDefault();
      search();
    }
    if (e.key === "Escape" && !$("dialog[open]")) sidebar(false);
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      modal.close();
      sidebar(false);
    }
  });
  function theme() {
    root.dataset.mode = mode;
    modal.dataset.mode = mode;
    $(".brand img").src =
      mode === "dark"
        ? "assets/official/logo.svg"
        : "assets/official/logo-light.svg";
    $("#mode").innerHTML = icon(mode === "dark" ? "sun" : "moon");
    document.querySelectorAll(".preview").forEach((el) => {
      el.dataset.brand = brandName;
      el.dataset.mode = mode;
    });
  }
  $("#mode").onclick = () => {
    mode = mode === "dark" ? "light" : "dark";
    theme();
  };
  function render() {
    const [key, title, desc, items] =
      categories.find(([i]) => "#" + i === location.hash) || categories[1];
    document.title = title + " · VEKTORA";
    $(".crumb b").textContent = title;
    document
      .querySelectorAll("aside a")
      .forEach((a) => a.removeAttribute("aria-current"));
    $(`aside nav a[href="#${key}"]`).setAttribute("aria-current", "page");
    $("#catalog").innerHTML =
      `<div class="intro"><div><h1>${title}</h1><p>${desc}</p></div><label class="picker">${icon("palette")}<select aria-label="Vizuální identita"><option value="vektora">VEKTORA</option><option value="forma">Forma</option><option value="luma">Luma</option></select>${icon("chevron-down")}</label></div>` +
      items
        .map(
          ([name, html], index) =>
            `<article class="example"><header><h2><span>0${index + 1}</span>${name}</h2><div class="tools"><div class="devices">${["monitor", "tablet", "smartphone"].map((i, n) => tool(i, ["Desktop", "Tablet", "Mobil"][n], `aria-pressed="${!n}" data-width="${["100%", "768px", "360px"][n]}"`)).join("")}</div><button class="source" aria-label="Kód a použití">${icon("code-xml")}<span>Kód</span></button>${tool("copy", "Kopírovat HTML", "data-copy")}</div></header><div class="stage"><div class="vk preview">${html}</div></div></article>`,
        )
        .join("");
    $(".picker select").value = brandName;
    $(".picker select").onchange = (e) => {
      brandName = e.target.value;
      theme();
    };
    document.querySelectorAll(".example").forEach((el, n) => {
      const [name, html, doc] = items[n];
      const code = () =>
        `<div class="vk" data-brand="${brandName}" data-mode="${mode}">\n${html}\n</div>`;
      el.querySelectorAll("[data-width]").forEach(
        (btn) =>
          (btn.onclick = () => {
            el.querySelectorAll("[data-width]").forEach((b) =>
              b.setAttribute("aria-pressed", String(b === btn)),
            );
            el.querySelector(".preview").style.width = btn.dataset.width;
          }),
      );
      async function copy(btn) {
        try {
          const original = btn.innerHTML;
          await navigator.clipboard.writeText(code());
          btn.innerHTML = icon("check") + " Hotovo";
          setTimeout(() => (btn.innerHTML = original), 1500);
        } catch {
          if (!modal.open) source();
          $("#content pre").focus();
          const r = document.createRange();
          r.selectNodeContents($("#content pre"));
          getSelection().removeAllRanges();
          getSelection().addRange(r);
          $("#content p").textContent =
            "Zkopírujte označené HTML pomocí Ctrl+C (na Macu Cmd+C).";
        }
      }
      function source() {
        show(
          name,
          `<p>${doc}</p><p>HTML · system.css · assets/ · icons.js · components.js · interactions.js</p><pre tabindex="0"></pre><button class="v-btn" aria-label="Kopírovat HTML">${icon("copy")} Kopírovat HTML</button>`,
        );
        $("#content pre").textContent = code();
        $("#content button").onclick = (e) => copy(e.currentTarget);
      }
      el.querySelector(".source").onclick = source;
      el.querySelector("[data-copy]").onclick = (e) => copy(e.currentTarget);
    });
    theme();
    initCalendars();
    window.scrollTo(0, 0);
  }
  window.onhashchange = render;
  render();
}
if (page === "index")
  matchMedia("(max-width:1050px)").onchange = () => {
    document.body.classList.remove("opened");
    $(".shell").inert = false;
  };
