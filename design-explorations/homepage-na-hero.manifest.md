# Manifest — homepagina, de band na de hero

Hoort bij `homepage-na-hero.html`. Eén rij per element dat aan data hangt of
tekst nodig heeft die nog niet bestaat. Geteld in de repo op 2026-12-14.

De band is `FeatureGrid.vue`. Die staat op de homepagina, op
`/bijles-[vak]-[stad]` en op `/kennisbank`; een nieuwe opbouw geldt voor alle
drie, tenzij de homepagina een eigen variant krijgt.

| Richting | Element | Bron | Klasse | Telling |
|---|---|---|---|---|
| alle | Kicker en kop | `FeatureGrid.vue` (vast in de template) | ✅ Echt | — |
| alle | Vier voordelen: titel en tekst | `features` in `site.ts` | ✅ Echt | 4/4 |
| Nu, B, C, D | Vier tekeningen | `public/img/feature-*.svg` | ✅ Echt | 4/4 |
| A | "27 docenten in ons team" | `stats[0]` | ⚠️ Echt, met de hand gezet | de terugvallijst telt 28 docenten |
| A | "vanaf €25 per uur, met een pakket" | laagste `price` in `pricingPlans` (Uitgebreid) | ✅ Echt | 3 pakketten: €25 · €27 · €30; losse les €36 |
| A | "5 dagen van aanmelding tot proefles" | zin in `features[2].body` ("vijf dagen") | ⚠️ Afgeleid uit tekst | geen meting in de repo |
| A | "100% universitair bèta-student" | `faqs` ("Al onze docenten zijn universitair bèta-student") | ⚠️ Afgeleid uit tekst | 28/28 docenten hebben een `study`, maar niet elke studie is een bèta-studie op naam (bv. Econometrics) |
| B | Foto | `public/img/persoonlijk-contact.webp` | ⚠️ Echt, te klein | 1024px breed; zacht op een groot scherm |
| C | Zes gezichten | `/api/docenten` (`tutors.ts` als terugval) | ✅ Echt | 28/28 met foto |
| C | Welke zes | — | ❌ Beslissing nodig | nu zes van de eerste acht uit de vaste volgorde |
| C | "27 docenten in ons team" | `stats[0]` | ⚠️ Echt, met de hand gezet | zie A |
| C | "Ons team →" | linklabel uit het teamblok op de homepagina | ✅ Echt | — |
| D | Vier korte regels onder de titels | — | ❌ Nieuwe tekst | ingekort uit `features[].body`; staat niet in `site.ts` |
| D | Vakkenband eronder | `subjectCards` | ✅ Echt | 3/3, ongewijzigd |

Bij het uitwerken van een richting krijgt elke ❌ en ⚠️ een besluit: bron
aansluiten, afleiden, tijdelijk invullen of schrappen.

## Besluiten richting D (2026-12-14)

Referentie: `homepage-na-hero-d.reference.html`.

| Element | Klasse | Besluit |
|---|---|---|
| Vier korte regels onder de titels | ❌ Nieuwe tekst | **Afleiden**: de regels uit het voorbeeld, als `short` per voordeel in `features` (`site.ts`). |
| Waar de strook komt | keuze | **Alleen de homepagina**: eigen component `FeatureStrip`; `FeatureGrid` blijft op de vakpagina's en de kennisbank. |
| De kop "Waarom onze leerlingen zo tevreden zijn?" | vervalt in het voorbeeld | **Onzichtbaar behouden**: `sr-only` h2 boven de strook. Bewuste afwijking van het voorbeeld in de HTML, niet in beeld. |
| De link "Lees meer over ons" | vervalt in het voorbeeld | **Schrappen** op de homepagina; Over ons blijft bereikbaar via het menu en "Lees ons verhaal". |
| De volledige uitleg per voordeel (`body`) | vervalt in het voorbeeld | **Schrappen** op de homepagina; blijft op de vakpagina's en de kennisbank. |

### Vergeleken met de referentie (2026-12-14)

Gemeten op 1440px en 390px. De strook is gelijk aan de referentie: 1180×114px
op desktop met vier vakken van 291px, 358×253px op mobiel als 2×2, 12px
radius, `shadow-float`, 56px over de onderrand van de hero.

Bewuste afwijkingen:

| Verschil | Waarom |
|---|---|
| De vakkenband eronder is 1400px breed en opent op 76px (referentie: 1180px en 56px) | Die band is niet aangepast; de referentie tekende hem vereenvoudigd. |
| Tussen 768 en 1024px staat de strook 2×2 met de tekening naast de tekst | De referentie kende alleen desktop en mobiel; vier naast elkaar past daar niet. |
| Verborgen h2 boven de strook | Besluit hierboven. |
