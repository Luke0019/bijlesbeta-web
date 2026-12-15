# Manifest: homepagina, onze vakken (vier richtingen met de foto's voorop)

Hoort bij `homepage-vakken-fotos.html` (2026-12-15). Per element: waar de
data vandaan komt en of die er al is.

- ✅ Echt: staat in de code of data en kan zo gebruikt worden.
- ⚠️ Soms / afgeleid: bestaat, maar moet bewerkt of gekozen worden.
- ❌ Nieuw: bestaat nog niet; moet geschreven, besloten of gebouwd worden.

## In alle richtingen

| Element | Bron | Status |
|---|---|---|
| Kicker "Specialisten in Bèta", kop "Onze vakken op een rijtje" | `app/pages/index.vue` | ✅ |
| Vaknaam, foto en link naar de vakpagina | `subjectCards` in `app/data/site.ts` | ✅ |
| Foto's `wiskunde.webp`, `natuurkunde.webp`, `scheikunde.webp` | `public/img/`, elk 760×625px, liggend | ⚠️ te klein voor een scherp scherm zodra ze groter staan dan ongeveer 380px breed (A en C) |

## A · Staande foto's

| Element | Bron | Status |
|---|---|---|
| Tekst van twee zinnen per vak | `subjectCards[].body` | ✅ letterlijk |
| Staande uitsnede (4:5) | Dezelfde liggende bestanden | ⚠️ de zijkanten vallen weg; scherper bronbestand gewenst |
| Pijl in plaats van "Kijk verder" | — | ❌ foto en titel worden de link; de knoptekst verdwijnt |

## B · Foto's in de logovorm

| Element | Bron | Status |
|---|---|---|
| Eén zin per vak | Eerste zin van `subjectCards[].body` | ⚠️ afgeleid; de tweede zin vervalt |
| Logovorm als uitsnede | Binnenvorm van `public/img/logo-mark.svg` | ⚠️ in het voorbeeld als SVG-`clipPath`; nog nergens op de site gebouwd |
| Schaduwvorm erachter | — | ❌ nieuw onderdeel (dezelfde vorm, zandkleur, verschoven) |
| Uitsnede per foto | — | ❌ per foto nakijken; nu gecentreerd |
| "Bijles wiskunde / natuurkunde / scheikunde" | — | ❌ nieuwe linktekst in plaats van "Kijk verder" |

## C · Eén fotostrook

| Element | Bron | Status |
|---|---|---|
| Vaknaam op een wit label | `subjectCards[].name` | ✅ |
| Tekst per vak (`subjectCards[].body`) | — | ⚠️ vervalt in deze richting |
| Pijl in plaats van "Kijk verder" | — | ❌ de hele foto wordt de link |

## D · Ronde hoeken op linnen

| Element | Bron | Status |
|---|---|---|
| Eén zin per vak | Eerste zin van `subjectCards[].body` | ⚠️ afgeleid; de tweede zin vervalt |
| Foto met ronde hoeken, witte rand en `shadow-float` | Ontwerpborden, zie CLAUDE.md | ⚠️ nog nergens gebouwd |
| "Bijles wiskunde / natuurkunde / scheikunde" | — | ❌ nieuwe linktekst in plaats van "Kijk verder" |

## Gemeten in het voorbeeld

Hoogte van de band op 1249px breed (desktop). Mobiel is niet gemeten.

| | Desktop |
|---|---|
| Nu | 665px |
| A | 788px |
| B | 749px |
| C | 577px |
| D | 663px |
