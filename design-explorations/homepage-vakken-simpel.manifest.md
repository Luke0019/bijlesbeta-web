# Manifest: homepagina, onze vakken (vier eenvoudige richtingen)

Hoort bij `homepage-vakken-simpel.html` (2026-12-15). Per element: waar de
data vandaan komt en of die er al is.

- ✅ Echt: staat in de code of data en kan zo gebruikt worden.
- ⚠️ Soms / afgeleid: bestaat, maar moet bewerkt of gekozen worden.
- ❌ Nieuw: bestaat nog niet; moet geschreven, besloten of gebouwd worden.

## In alle richtingen

| Element | Bron | Status |
|---|---|---|
| Kicker "Specialisten in Bèta", kop "Onze vakken op een rijtje" | `app/pages/index.vue` | ✅ |
| Vaknaam en link naar de vakpagina | `subjectCards` in `app/data/site.ts` | ✅ |
| Vakfoto's `wiskunde.webp`, `natuurkunde.webp`, `scheikunde.webp` | `public/img/` | ⚠️ vervallen op de homepagina in alle vier; drie kennisbankartikelen gebruiken ze nog als omslag |

## A · Drie regels

| Element | Bron | Status |
|---|---|---|
| Tekst van twee zinnen per vak | `subjectCards[].body` | ✅ letterlijk |
| Pijl in plaats van "Kijk verder" | — | ❌ de hele regel wordt de link; de knoptekst verdwijnt |

## B · Vak met formule

| Element | Bron | Status |
|---|---|---|
| Tekst per vak | `subjectCards[].body` | ✅ letterlijk |
| Formule per vak (a² + b² = c², F = m · a, C + O₂ → CO₂) | — | ❌ keuze en nieuw veld per vak; C + O₂ → CO₂ staat in het kennisbankartikel over reactievergelijkingen, de andere twee zijn gekozen |
| Formules zetten | `TeX.vue` (KaTeX) of als vaste SVG | ⚠️ KaTeX wordt nu alleen op kennisbankartikelen geladen; drie vaste tekeningen zijn lichter |
| "Bijles wiskunde / natuurkunde / scheikunde" | — | ❌ nieuwe linktekst in plaats van "Kijk verder" |

## C · Eén foto, drie vakken

| Element | Bron | Status |
|---|---|---|
| Onderwerpen per vak | Ingekort uit `subjects[].description` in `site.ts` | ⚠️ afgeleid; bij natuurkunde eindigt de zin op "en meer" |
| Foto | `public/img/uitleg-b.webp` | ⚠️ staat ook op `/u-pas`, `/excel-training-groningen` en twee landingspagina's |
| De twee zinnen per vak (`subjectCards[].body`) | — | ⚠️ vervallen in deze richting |

## D · Eén strook

| Element | Bron | Status |
|---|---|---|
| Tekst per vak | `subjectCards[].body` | ✅ letterlijk |
| "Bijles wiskunde / natuurkunde / scheikunde" | — | ❌ nieuwe linktekst in plaats van "Kijk verder" |

## Gemeten in het voorbeeld

Hoogte van de band op 1249px breed (desktop). Mobiel is niet gemeten.

| | Desktop |
|---|---|
| Nu | 665px |
| A | 588px |
| B | 595px |
| C | 609px |
| D | 467px |
