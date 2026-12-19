# Práce s VEKTORA přes Codex

- Před změnou přečti README.md a docs/usage.md. Pracuj v aktuálním repozitáři. Další worktree vytvoř pouze na výslovnou žádost.
- Pro zákaznické zadání nejprve vyber vhodné varianty z components.js, identitu definuj tokeny. Respektuj hranice cílového projektu. Bez zadání neměň jiné repozitáře ani produkci.
- Zachovej přímé spuštění bez buildu, lokální aktiva a licence. Sdílené styly piš do system.css s prefixem v-, rozhraní katalogu drž v catalog.css.
- Novou variantu přidej do categories ve tvaru [název, HTML, návod]. Kategorie má stabilní klíč odpovídající ikoně, název, popis a pole variant. Zachovej existující fragmenty URL. Aktualizuj počet v README a případně testech.
- Odděl obsluhu v interactions.js od vykreslování v app.js. Podporuj více výskytů bez duplicitních ID. Preferuj nativní prvky, viditelný fokus a čitelné popisky. Zachovej označení lokálního dema.
- Ověř všechny identity a oba režimy, otestuj klávesnici, mobilní menu a cíle odkazů. Spusť tests/browser.cjs podle README, prohlédni screenshoty a do commitu zahrň jen zamýšlené změny. Uveď neprovedené kontroly.
