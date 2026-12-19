const icon = (name) => icons[name];
const button = (label, action, alt = false, symbol = "") =>
  `<button type="button" class="v-btn ${alt ? "v-alt" : ""}" data-action="${action}">${label}${symbol ? icon(symbol) : ""}</button>`;
const actions = `<div class="v-actions">${button("Začít projekt", "contact", false, "arrow-right")}${button("Naše práce", "work", true)}</div>`;
const block = (html) => `<section class="v-block">${html}</section>`;
const label = (text) => `<div class="v-label">${text}</div>`;
const links = `<nav class="v-links"><a href="web.html#services">Služby</a><a href="web.html#projects">Realizace</a><a href="web.html#contact">Kontakt</a></nav>`;
const logo = '<a class="v-brand" href="web.html">FORMA.</a>';
const menu = `<details class="v-nav"><summary>${icon("menu")} Menu</summary>${links}</details>`;
const header = `<header class="v-bar v-site">${logo}${links}<div class="v-mobile">${menu}</div><a class="v-btn" href="web.html#contact">Konzultace ${icon("arrow-up-right")}</a></header>`;
const villa =
  '<img src="assets/villa.svg" alt="Vila s dřevěnými lamelami u bazénu" width="640" height="610" style="height:auto">';
const split = `<section class="v-hero v-split"><div>${label("Ateliér Forma")}<h1 class="v-title">Prostor pro život.</h1><p>Navrhujeme domy a interiéry s respektem k místu i vašemu rytmu života.</p><div class="v-actions"><a class="v-btn" href="web.html#projects">Prohlédnout stavby ${icon("arrow-right")}</a></div></div>${villa}</section>`;
const grid = (items) =>
  `<div class="v-grid">${items.map((content) => `<article class="v-card">${content}</article>`).join("")}</div>`;
const services = grid(
  [
    [
      "diamond",
      "Architektura",
      "Od prvního náčrtu po dokumentaci rodinného domu.",
    ],
    ["boxes", "Interiéry", "Dispozice, materiály a nábytek na míru."],
    ["layers", "Rekonstrukce", "Obnova původních staveb s citem pro detail."],
  ].map(
    ([i, title, text]) => icon(i) + "<h3>" + title + "</h3><p>" + text + "</p>",
  ),
);
const portfolio = grid([
  villa + "<strong>Vila u řeky</strong><p>Beroun · 2025</p>",
  '<img src="assets/tower.svg" alt="Cihlový bytový dům"><strong>Dům na nároží</strong><p>Brno · 2024</p>',
]);
const quote =
  '<figure class="v-card"><blockquote class="v-heading">„Náš dům je světlý i v listopadu. Přesně tak jsme si ho vysnili.“</blockquote><figcaption>Anna a David · Vila u řeky</figcaption></figure>';
const contact = `<form class="v-card" method="dialog" data-demo><label>Váš e-mail<input required type="email" name="email" autocomplete="email" placeholder="jmeno@example.cz"></label><label>Co plánujete?<textarea required minlength="5" rows="3" name="message"></textarea></label><button class="v-btn">Vyzkoušet odeslání ${icon("send")}</button><p role="status">Demo · Údaje se nikam neodesílají ani neukládají.</p></form>`;
const footer = `<footer class="v-bar"><div>${logo}<p>© 2026 Ateliér Forma · Ukázkový web</p></div>${links}</footer>`;
const table = `<div class="v-card v-table" tabindex="0" role="region" aria-label="Zakázky"><div class="v-row"><h3>Zakázky</h3><select aria-label="Filtrovat stav" data-filter><option value="">Všechny stavy</option><option>Hotovo</option><option>Probíhá</option><option>Čeká</option></select></div><table><thead><tr><th>Projekt</th><th>Klient</th><th>Stav</th><th>Částka</th></tr></thead><tbody>${[
  ["Redesign", "Forma", "Hotovo", "62 000"],
  ["E-shop", "Luma", "Probíhá", "85 000"],
  ["Portál", "Orbis", "Čeká", "45 000"],
]
  .map((row) => "<tr><td>" + row.join("</td><td>") + " Kč</td></tr>")
  .join("")}</tbody></table></div>`;
const calendar = `<section class="v-card" data-calendar><div class="v-row"><button aria-label="Předchozí měsíc" data-step="-1">${icon("chevron-left")}</button><b aria-live="polite"></b><button aria-label="Další měsíc" data-step="1">${icon("chevron-right")}</button></div><div class="v-days"></div><p role="status">Demo · Výběr data nevytváří rezervaci.</p></section>`;
const metrics = grid(
  ["Objem zakázek", "Počet projektů", "Dokončeno"].map(
    (name, i) =>
      icon(["chart-no-axes-combined", "folder-kanban", "check"][i]) +
      "<div>" +
      name +
      "</div><strong>" +
      ["192 000 Kč", "3", "1"][i] +
      "</strong>",
  ),
);
const chart = `<section class="v-card"><h3>Tržby v tisících Kč</h3><div class="v-chart">${[32, 58, 47, 85, 61, 97].map((n, i) => `<div style="height:${n}%"><small>${["Led", "Úno", "Bře", "Dub", "Kvě", "Čvn"][i]}<br>${n}</small></div>`).join("")}</div></section>`;
const demo = "Demo · Fiktivní data bez napojení na server.";
const categories = [
  [
    "panel-top",
    "Navigace",
    "Hlavičky s odkazy na sekce a hlavní výzvou k akci.",
    [
      ["Klasická hlavička", header, "Upravte cíle odkazů a název značky."],
      [
        "Kompaktní lišta",
        `<header class="v-bar">${logo}${menu}</header>`,
        "Pro krátkou navigaci s rozbalovacím menu.",
      ],
    ],
  ],
  [
    "panels-top-left",
    "Hero sekce",
    "Úvodní sekce pro první dojem a jasnou výzvu k akci.",
    [
      [
        "Digitální studio",
        `<section class="v-hero v-wave">${label("Digitální studio")}<h1 class="v-title">Tvoříme weby,<br><span>které vyniknou.</span></h1><p>Propojujeme design a technologie. Vytváříme weby a aplikace, které posouvají váš byznys.</p>${actions}</section>`,
        "Použijte na začátku stránky. Zachovejte krátký nadpis a přibalte assets/wave.webp.",
      ],
      [
        "Produktová platforma",
        `<section class="v-hero v-center">${label("Luma Cloud")}<h1 class="v-title">Celý tým. <span>Jedno místo.</span></h1><p>Projekty, termíny a výsledky v jednom přehledu.</p><div class="v-actions"><a class="v-btn" href="dashboard.html">Vyzkoušet demo ${icon("arrow-right")}</a></div></section>`,
        "Pro produkt s jediným hlavním cílem. Odkaz vede do ukázkové aplikace.",
      ],
      [
        "Architektonický ateliér",
        split,
        "Obrázek nahraďte vlastní realizací a aktualizujte jeho alternativní text.",
      ],
    ],
  ],
  [
    "mouse-pointer-click",
    "Tlačítka a CTA",
    "Primární a doplňkové akce.",
    [
      [
        "Dvojice akcí",
        block(actions),
        "Nastavte obsluhu data-action pro kontakt a portfolio.",
      ],
      [
        "Výzva k akci",
        block(
          `<div class="v-row"><h2 class="v-heading">Máte nápad?</h2>${button("Napište nám", "contact", false, "arrow-up-right")}</div>`,
        ),
        "Umístěte před patičku.",
      ],
    ],
  ],
  [
    "text-cursor-input",
    "Formuláře",
    "Vstupy s nativní validací a oznámením výsledku.",
    [
      [
        "Kontaktní formulář",
        block(contact),
        "Demo kontroluje e-mail a minimálně pět znaků zprávy. Pro produkci doplňte serverovou validaci.",
      ],
    ],
  ],
  [
    "boxes",
    "Karty služeb",
    "Přehled nabídky v pružné mřížce.",
    [
      [
        "Služby ateliéru",
        block(services),
        "Přidejte další article dovnitř v-grid.",
      ],
    ],
  ],
  [
    "credit-card",
    "Ceníky",
    "Srovnání tarifů a individuální nabídky.",
    [
      [
        "Tarify",
        block(
          grid(
            ["Start", "Studio", "Firma"].map(
              (n, i) =>
                `<h3>${n}</h3><strong>${[290, 590, 990][i]} Kč / měs.</strong><p>Pro ${[2, 5, 10][i]} uživatelů</p><div class="v-actions">${button("Poptat " + n, "contact", i !== 1)}</div>`,
            ),
          ),
        ),
        "Zvýrazněte jeden doporučený tarif.",
      ],
      [
        "Cena na míru",
        block(
          `<div class="v-card v-row"><h3>Návrh interiéru</h3><b>od 900 Kč / m²</b>${button("Konzultace", "contact")}</div>`,
        ),
        "Uveďte jednotku a rozsah služby.",
      ],
    ],
  ],
  [
    "gallery-horizontal-end",
    "Reference",
    "Realizace a zkušenosti zákazníků.",
    [
      [
        "Portfolio",
        block(portfolio),
        "Použijte obrázky stejného poměru stran.",
      ],
      ["Citace", block(quote), "Doplňte schválenou citaci a autora."],
    ],
  ],
  [
    "table-2",
    "Tabulky",
    "Přístupné zobrazení a filtrování dat.",
    [
      [
        "Seznam zakázek",
        block(table),
        "Filtr porovnává text třetího sloupce. Na mobilu se tabulka posouvá vodorovně.",
      ],
    ],
  ],
  [
    "layout-dashboard",
    "Dashboardy",
    "Přehled aktivit s ukázkovými daty.",
    [
      [
        "Metriky",
        block(label("Demo") + metrics),
        "Statické hodnoty nahraďte daty ze serveru.",
      ],
      [
        "Vývoj tržeb",
        block(label("Demo") + chart),
        "Nastavte výšku sloupce v procentech a textovou hodnotu.",
      ],
    ],
  ],
  [
    "calendar-days",
    "Kalendáře",
    "Měsíční pohled s volbou dne.",
    [
      [
        "Výběr data",
        block(calendar),
        "Inicializujte pomocí initCalendars po vložení do DOM. Výběr je pouze lokální.",
      ],
    ],
  ],
  [
    "panel-bottom",
    "Patičky",
    "Ukončení stránky s odkazy.",
    [
      ["Navigační patička", footer, "Sdílejte odkazy s hlavičkou."],
      [
        "Kontaktní patička",
        `<footer class="v-block v-center"><h2 class="v-heading">Pojďme tvořit spolu.</h2><a href="web.html#contact">Kontaktovat tým ↗</a></footer>`,
        "Pro stránky s jedinou navazující akcí.",
      ],
    ],
  ],
  [
    "smartphone",
    "Mobilní navigace",
    "Ovládání pro malé obrazovky.",
    [
      [
        "Rozbalovací menu",
        block(menu),
        "Nativní details rozbalíte klávesami Enter nebo mezerníkem.",
      ],
      [
        "Spodní lišta",
        `<nav class="v-bar">${[
          ["globe", "Web", "web"],
          ["layout-dashboard", "Přehled", "dashboard"],
          ["layers", "Katalog", "index"],
        ]
          .map(([i, t, url]) => `<a href="${url}.html">${icon(i)} ${t}</a>`)
          .join("")}</nav>`,
        "Použijte pro tři hlavní cíle aplikace.",
      ],
    ],
  ],
];
