# VEKTORA Design System 1.0

Český katalog s 21 ukázkami ve 12 kategoriích. HTML5, CSS a JavaScript bez sestavení, CDN a povinných balíčků. Vyžaduje moderní prohlížeč s podporou container queries, dialog a color-mix.

## Spuštění

Z kořene repozitáře spusťte `python3 -m http.server 8080 --bind 127.0.0.1` a otevřete `http://127.0.0.1:8080/`. Funguje také přímé otevření index.html. Schránka může vyžadovat localhost nebo HTTPS.

- `index.html` obsahuje katalog. Hledejte pomocí Ctrl+K nebo Cmd+K. V nabídce s paletou zvolte VEKTORA, Forma nebo Luma. Tlačítko se sluncem či měsícem přepne režim. Na větších displejích můžete omezit šířku ukázky na 768 nebo 360 px.
- `web.html` představuje architektonický ateliér Forma s portfoliem a kontaktním formulářem.
- `dashboard.html` zobrazuje fiktivní data Luma, graf, kalendář a filtrovatelné zakázky.

Formuláře nic neodesílají, kalendář nevytváří rezervace a data po obnovení stránky nezůstávají. Ukázky nemají backend ani autentizaci.

## Struktura

| Soubor | Účel |
|---|---|
| system.css | Tokeny, témata a komponenty v-* |
| catalog.css | Rozhraní katalogu a odkazy zpět |
| components.js | HTML šablony, varianty a poznámky k použití |
| interactions.js | Formuláře, modální okna, filtr a kalendář |
| app.js | Sestavení stránek, navigace, režimy, kopírování |
| icons.js, assets/ | Lokální ikony Lucide, písmo Manrope, licence, ilustrace |
| docs/usage.md | [Přenos, témata a Laravel](docs/usage.md) |

## Screenshoty

| Stránka | Mobil | Tablet | Desktop |
|---|---|---|---|
| Katalog | [360](docs/index-360.jpg) | [768](docs/index-768.jpg) | [1440](docs/index-1440.jpg) |
| Forma | [360](docs/web-360.jpg) | [768](docs/web-768.jpg) | [1440](docs/web-1440.jpg) |
| Luma | [360](docs/dashboard-360.jpg) | [768](docs/dashboard-768.jpg) | [1440](docs/dashboard-1440.jpg) |

## Testy

Při běžícím lokálním serveru spusťte v druhém terminálu následující příkazy. Balíčky jsou potřeba jen pro vývojové testy. Cestu k systémovému Chromiu lze předat přes proměnnou CHROMIUM.

```sh
npm install --no-save --package-lock=false playwright axe-core
CHROMIUM=/usr/bin/chromium node tests/browser.cjs
```

Test obnoví devět JPG v docs, kontroluje přetečení ve všech kategoriích pro tři šířky, tři identity a dva režimy, ověřuje vybrané interakce a zachytává chyby stránky a HTTP. Při šířce 1440 px spustí axe-core pro WCAG 2.0 a 2.1 A/AA na výchozích stránkách a v obou režimech kategorií VEKTORA. Automatické kontroly doplňte ruční zkouškou klávesnice, čtečky obrazovky a kontrastu nad grafikou.
