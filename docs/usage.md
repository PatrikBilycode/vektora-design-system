# Od katalogu k zákaznickému webu

## Přenos

1. Vyberte identitu, režim a variantu. Přes **Kód** otevřete popis a HTML. Ikona kopírování zkopíruje původní šablonu včetně obalu .vk a inline SVG, bez právě zadaných údajů.
2. Přeneste system.css a assets ve stejném vzájemném umístění. Vložte HTML do cílové stránky. Obal .vk zajišťuje kontext pro responzivní pravidla. Styly knihovny platí na .vk a uvnitř něj. Písmo je registrováno pod názvem VektoraManrope. Styly hostitelského webu mohou stále působit dovnitř komponent, proto po vložení zkontrolujte jejich vzhled.
3. Pro statické bloky stačí CSS. Pro plné demo načtěte v pořadí uvedeném níže lokální skripty. Vlastní stránka nepotřebuje app.js, catalog.css ani examples.css. Ukázkové odkazy na web.html, dashboard.html a index.html přepište na vlastní cíle.
4. U každé stránky ponechte jeden hlavní nadpis, upravte úrovně dalších nadpisů, názvy tlačítek, alternativní texty a měnu. Ověřte focusem a klávesou Enter všechny akce.

```html
<link rel="stylesheet" href="system.css">
<script defer src="icons.js"></script>
<script defer src="components.js"></script>
<script defer src="interactions.js"></script>
<script defer src="customer.js"></script>
```

V customer.js zavolejte `initCalendars(document)` jednou po vložení kalendářů. Dynamicky vloženým blokům předejte jen nového rodiče. Filtry a formuláře využívají delegované události. Atribut data-action s hodnotou contact či work otevírá demo dialog s obsahem z components.js. Pokud použijete samostatné odkazy, můžete tuto obsluhu vynechat. Zachovejte přiložené licence Lucide a Manrope při distribuci.

## Vlastní identita

Přidejte za system.css vlastní CSS. Nastavte značku a režim na stejném prvku, například `<div class="vk" data-brand="dub" data-mode="light">`. Pro celý web použijte společný obal .vk kolem obsahu. Samostatné obaly potřebují vlastní atributy. Pro přepínač katalogu doplňte option v app.js.

```css
.vk[data-brand="dub"] {
  --primary: #285138;
  --accent: #b7eead;
  --end: #dcffc5;
  --bg: #102719;
  --surface: #183421;
  --fg: #ffffff;
  --muted: #cadecc;
  --font: Arial, sans-serif;
  --display: Georgia, serif;
  --radius: 6px;
  --gap: 24px;
  --shadow: 0 8px 22px #0002;
}
.vk[data-brand="dub"][data-mode="light"] {
  --bg: #f9fcf7;
  --surface: white;
  --fg: #102719;
  --accent: #245c32;
  --end: #385731;
  --muted: #475b47;
}
```

Primární tlačítko má bílý text. Volte dost tmavou výplň. Ověřte kontrast běžného textu alespoň 4,5 ku 1 a velkého textu 3 ku 1. Pro jinou grafiku upravte pozadí .v-wave::before nebo zvolte variantu v-split s vlastní fotografií.

## Laravel a Blade

Přenesené HTML uložte například do resources/views/components/vk/service.blade.php. Parametry předejte přes props, dynamické hodnoty vypisujte s escapováním. Cesty převeďte na asset() a odkazy na route() podle cílové aplikace.

```blade
@props(['title'])
<article class="v-card">
  <h3>{{ $title }}</h3>
  <p>{{ $slot }}</p>
</article>
```

Vložte komponentu do .vk > .v-grid. Do HTML řetězců katalogu nikdy nevkládejte uživatelské vstupy. Při přechodu na skutečný formulář odstraňte data-demo, nahraďte method="dialog" za POST, nastavte action, @csrf, validaci na serveru a výpis chyb. U administrace doplňte přihlášení a autorizaci, u rezervací ověřujte dostupnost na serveru. Demo označení odstraňte až po ověření skutečného ukládání a chybových stavů.
