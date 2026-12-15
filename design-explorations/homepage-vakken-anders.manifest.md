# Manifest: homepagina, de plek van de vakken (vier andere invullingen)

Hoort bij `homepage-vakken-anders.html` (2026-12-15). Vier blokken voor de
plek van "Onze vakken op een rijtje" die iets anders tonen dan de vakken
zelf. Per element: waar de data vandaan komt en of die er al is.

- ✅ Echt: staat in de code of data en kan zo gebruikt worden.
- ⚠️ Soms / afgeleid: bestaat, maar moet bewerkt of gekozen worden.
- ❌ Nieuw: bestaat nog niet; moet geschreven, besloten of gebouwd worden.

## In alle richtingen

| Element | Bron | Status |
|---|---|---|
| Links naar de drie vakpagina's | `subjectCards[].slug` via `landingPath` | ✅ blijven in elke richting bestaan |
| Vakfoto's `wiskunde.webp`, `natuurkunde.webp`, `scheikunde.webp` | `public/img/` | ⚠️ vervallen op de homepagina; drie kennisbankartikelen gebruiken ze nog als omslag |

## A · Het bord

| Element | Bron | Status |
|---|---|---|
| Kicker "Maakt het antwoord logisch." | `tagline` in `site.ts` | ✅ |
| Kop "Zo leggen wij het uit" | — | ❌ nieuwe tekst |
| Zin per vak in de keuzelijst | `subjectCards[].body` | ✅ |
| Som wiskunde: `x²·sin(5x)` en de afgeleide | `technieken-voor-differentieren` in `kennisbank.ts` | ✅ formules letterlijk uit het artikel; daar is het een onderdeel van een grotere opgave |
| Som natuurkunde: 4 + 2 + 4 km, 20 km/h | `snelheid-en-versnelling` | ✅ opgave en uitwerking letterlijk |
| Som scheikunde: pH van 0,020 M | `ph-berekeningen` | ⚠️ formules letterlijk; de vraagzin is afgeleid |
| Uitleg per stap (één zin) | — | ❌ nieuwe tekst, 9 zinnen |
| Onderwerplabel ("de productregel") | — | ❌ nieuwe tekst, 3 labels |
| Artikeltitel en leestijd | `articles[].title`, `readingMinutes` | ✅ |
| Welke som per vak | — | ❌ besluit: vast in `site.ts`, of een veld op het artikel |
| Formules zetten | `TeX.vue` (KaTeX) | ⚠️ de KaTeX-stylesheet wordt nu alleen op kennisbankartikelen geladen (~23 KB) |
| Link naar de kennisbank vanaf de homepagina | — | ⚠️ nieuw: de kennisbank heeft nu geen link in pagina, menu of voet |

## B · Je docent per vak

| Element | Bron | Status |
|---|---|---|
| Kicker "Specialisten in Bèta" | `index.vue` | ✅ |
| Kop "Onze vakken, en wie ze geeft" | — | ❌ nieuwe tekst |
| "19 / 27 / 24 docenten" | Geteld uit `expertise` (vaste lijst van 28 in `tutors.ts`; live via `/api/docenten`) | ⚠️ klopt alleen als het portaal de expertises invult; de cijferband noemt 27 |
| Voornaam, studie, foto | `/api/docenten` | ✅ 28/28; foto's komen van het portaal |
| Citaat Thomas | Derde zin van zijn `bio` | ⚠️ ingekort: "echter" en "met een NT/NG profiel" weggelaten |
| Citaat Nick | Vierde zin van zijn `bio` | ⚠️ ingekort: eindigt voor ", en een slechte uitleg…" |
| Citaat Tymen | Laatste zin van zijn `bio` | ⚠️ ingekort: "Met de kennis die ik tijdens mijn studie heb opgedaan" weggelaten |
| Welke docent bij welk vak | — | ❌ besluit, en akkoord van de docent; er is geen veld "uitgelicht" |
| Squircle-portret (wit kader, `shadow-float`) | Ontwerpborden, zie CLAUDE.md | ⚠️ nog nergens gebouwd |

## C · Het schooljaar

| Element | Bron | Status |
|---|---|---|
| Drukte per maand (1 tot 4) | `drukte.expected` in `laatste-plekken-utrecht.ts` | ⚠️ met de hand ingevuld voor Utrecht; voor Groningen niet vastgesteld |
| "Verwachte drukte", "Nu", "Nu rustig", niveaus | `drukte.chartTitle`, `nowTag`, `status`, `levels` | ✅ |
| Groen tot en met "normaal", amber vanaf "druk" | `DrukteDashboard.vue` | ✅ |
| Titel en tekst rechts | `drukte.title`, `drukte.body` | ✅ letterlijk |
| Twaalf maanden vanaf september | — | ⚠️ het bestaande dashboard toont zes maanden vanaf nu (`span: 6`) |
| "Hoogseizoen: toetsweken en examens" | Afgeleid uit `highSeason` en `drukte.body` | ⚠️ |
| Kicker "Het schooljaar in beeld", kop "Begin voordat het druk wordt" | — | ❌ nieuwe tekst |
| Aantal vrije plekken | `spotsLeft` | ❌ bewust weggelaten: bestaat alleen voor Utrecht |

## D · Bij jou thuis

| Element | Bron | Status |
|---|---|---|
| Kicker "Wij komen naar jou toe", tekst | `landings`: `aan-huis-groningen` (`kicker`, `intro`) | ✅ letterlijk |
| Kop "Bijles aan je eigen bureau" | Afgeleid uit `seoParagraphs[0]` ("aan je eigen bureau") | ❌ nieuwe tekst |
| Centrum, Helpman, Paddepoel, "een dorp in de omgeving" | `seoParagraphs[1]` van dezelfde pagina | ✅ |
| Kaart | `public/img/map.svg` (128 KB) | ⚠️ toont alleen de stad Groningen, met andere wijknamen dan de chips |
| "45.000 km · Naar bijles gefietst · Meer dan 1 keer de wereld rond!" | `stats[2]` | ⚠️ staat ook in de cijferband verderop |
| Links aan huis Groningen en Utrecht | `landings`: `aan-huis-groningen`, `aan-huis-utrecht` | ✅ beide pagina's hebben nu geen link vanaf de homepagina |

## Gemeten in het voorbeeld

Hoogte van de band op 1249px breed (desktop). Mobiel is niet gemeten.

| | Desktop |
|---|---|
| Nu | 665px |
| A | 761px |
| B | 670px |
| C | 718px |
| D | 702px |
