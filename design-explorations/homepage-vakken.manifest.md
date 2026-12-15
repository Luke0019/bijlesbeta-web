# Manifest: homepagina, onze vakken

Hoort bij `homepage-vakken.html` (2026-12-14). Per element in de voorbeelden:
waar de data vandaan komt en of die er al is.

- ✅ Echt: staat in de code of data en kan zo gebruikt worden.
- ⚠️ Soms / afgeleid: bestaat, maar moet bewerkt of gekozen worden.
- ❌ Nieuw: bestaat nog niet; moet geschreven of besloten worden.

## In alle richtingen

| Element | Bron | Status |
|---|---|---|
| Kicker "Specialisten in Bèta", kop "Onze vakken op een rijtje" | `app/pages/index.vue` | ✅ |
| Vaknaam, tekst van twee zinnen, foto, link naar de vakpagina | `subjectCards` in `app/data/site.ts` | ✅ |
| Foto's `wiskunde.webp`, `natuurkunde.webp`, `scheikunde.webp` | `public/img/`, elk 760×625px | ✅ |

## A · Fototegels

| Element | Bron | Status |
|---|---|---|
| Eén zin per vak | Eerste zin van `subjectCards[].body` | ⚠️ afgeleid; de tweede zin vervalt |
| Foto op tegelformaat | Dezelfde 760×625px bestanden | ⚠️ te klein voor een retina-scherm op deze grootte |
| Pijl in plaats van "Kijk verder" | — | ❌ de hele tegel wordt de link; de knoptekst verdwijnt |

## B · Rijen met onderwerpen

| Element | Bron | Status |
|---|---|---|
| Onderwerpen per vak (Mechanica, Elektriciteit, …) | Afgeleid uit één zin in `subjects[].description` in `site.ts` | ❌ er is geen lijst; de zin eindigt bij natuurkunde op "en meer" |
| Links Wiskunde A en Wiskunde B | `landings`: `wiskunde-a-groningen`, `wiskunde-b-groningen` | ✅ |
| Wiskunde C, Wiskunde D, Statistiek als label | Genoemd in `subjects[0].description` | ⚠️ geen eigen pagina, dus geen link |
| "19 / 27 / 24 docenten" | Geteld uit `expertise` in de docentenlijst (`/api/docenten`; hier uit de vaste lijst van 28 in `app/data/tutors.ts`) | ⚠️ klopt alleen als het portaal de expertises invult; de cijferband noemt los daarvan een vast getal (27) |
| "geven dit vak" | — | ❌ nieuwe tekst |

## C · Vak met kennisbank

| Element | Bron | Status |
|---|---|---|
| Artikeltitels en leestijd | `articles` in `app/data/kennisbank.ts` (`title`, `readingMinutes`) | ✅ |
| Welke drie artikelen per vak | In het voorbeeld met de hand gekozen | ❌ er is geen veld "uitgelicht"; kiezen of de nieuwste nemen |
| "9 / 7 / 6 artikelen in de kennisbank" | Geteld uit `tags`; Wiskunde telt ook de tags Wiskunde A en Statistiek mee, "Het Periodiek Systeem" telt bij natuurkunde en scheikunde | ⚠️ de koppeling tag → vak bestaat nog niet |
| "Alle artikelen" | `/kennisbank/category/<slug>/` bestaat | ⚠️ de categorie Wiskunde toont 3 artikelen, niet de 9 uit de telling; Wiskunde A en Statistiek zijn aparte categorieën |
| "Uit de kennisbank" | — | ❌ nieuwe tekst |

## D · Wegwijzer

| Element | Bron | Status |
|---|---|---|
| Eén zin per vak | Eerste zin van `subjectCards[].body` | ⚠️ afgeleid |
| Links Wiskunde A en Wiskunde B | `landings` | ✅ |
| vmbo, havo, vwo met een regel eronder | `landings`: `vmbo`, `havo`, `vwo`, elk met `kicker` | ✅ de regels zijn de bestaande kickers van die pagina's |
| Groningen, Utrecht | `landings`: `aan-huis-groningen`, `aan-huis-utrecht` | ✅ |
| Labels "Op vak", "Op niveau", "Bij jou thuis" | — | ❌ nieuwe tekst |

## Gemeten in het voorbeeld

Hoogte van de band, voorbeeld op 1302px breed en op 388px (mobiel):

| | Desktop | Mobiel |
|---|---|---|
| Nu | 669px | 1488px |
| A | 688px | 872px |
| B | 830px | 1008px |
| C | 706px | 1531px |
| D | 642px | 894px |

## Wat nu niet gelinkt is

Gecontroleerd in `index.vue`, `SiteHeader.vue`, `SiteFooter.vue` en `nav` in
`site.ts`:

- De homepagina linkt naar drie vakpagina's (wiskunde, natuurkunde,
  scheikunde); de voet naar die drie plus `aan-huis-groningen`.
- Wiskunde A, Wiskunde B, vmbo, havo, vwo, `aan-huis` en `aan-huis-utrecht`
  hebben vanaf de homepagina geen link in de pagina zelf of in menu en voet.
- De kennisbank staat niet in het menu, niet in de voet en niet op de
  homepagina.
