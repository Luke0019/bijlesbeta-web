# Merk voor ontwerpverkenningen — Bijles Bèta

Vastgelegd op 2026-12-14, met de hand (het scanscript van de skill is niet
uitgevoerd). Pas dit bestand of `_template.html` gerust aan; zeg "rebrand the
explorations" om de chrome opnieuw af te leiden.

## Bronnen

- `app/assets/css/main.css` — het `@theme`-blok is de bron van waarheid voor
  kleur, radius, schaduw en lettertypes.
- `CLAUDE.md`, sectie "Design work" — de regels achter de tokens (één amber,
  drie gronden, drie radii, twee schaduwen, typeschaal tot 32px).
- `public/fonts/` — Plus Jakarta Sans en Open Sans, lokaal geserveerd; het
  template laadt ze via `../public/fonts/`, dus zonder Google Fonts.

## Toegepast op de chrome

| Rol | Waarde | Token |
|---|---|---|
| Paginagrond | `#f5f3e9` | `parchment` |
| Paneel in de chrome | `#f8f6ec` | `linen` |
| Inkt (koppen, donkere blokken) | `#1d1d1b` | `ink-900` |
| Lopende tekst | `#333` | `ink-800` |
| Secundaire tekst | inkt op 55% / 72% | `ink-700`, `ink-muted` |
| Accent | `#ffbb00` | `brand-500` |
| Lijnen | inkt op 10% | `line-ink` |
| Radius | 4 / 8 / 12px | `btn`, `card`, `block` |
| Schaduw | `0 4px 34px rgb(0 0 0 / .1)` | `shadow-panel` |
| Koppen | Plus Jakarta Sans 700 | `font-display` |
| Tekst | Open Sans | `font-sans` |

## Keuzes

- Lichte chrome op `parchment`; het donkere beslisblok onderaan is `ink-900`.
- Amber staat in de chrome nooit als tekst op een lichte grond (contrast
  ~1,6:1); het is een vlak of een stip, met inkt als tekstkleur.
- De labels in de chrome zijn Nederlands, net als de site.
- Toegevoegd aan het standaardtemplate: een Desktop/Mobiel-schakelaar (de
  varianten reageren op de breedte van hun kader via container queries) en een
  regel "Daarna op de pagina" per richting.

## Regels voor de varianten

De voorbeelden dragen de huisstijl: H1 32px op een regel van 44px, sectietitel
28px, tekst 15–16px, knoppen 15px/700 op 4px radius, kaarten zonder hover.
De H1 van de homepagina blijft letterlijk "Bijles in wiskunde, natuurkunde en
scheikunde" — titels en koppen zijn een SEO-signaal (zie CLAUDE.md).
