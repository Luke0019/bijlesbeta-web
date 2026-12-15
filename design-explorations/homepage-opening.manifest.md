# Manifest — homepagina, de opening

Hoort bij `homepage-opening.html`. Eén rij per element dat aan data hangt of
tekst nodig heeft die nog niet bestaat. Geteld in de repo op 2026-12-14.

| Richting | Element | Bron | Klasse | Telling |
|---|---|---|---|---|
| alle | H1, heroparagraaf | `app/pages/index.vue` | ✅ Echt | — |
| alle | Beoordelingsregel (Uitstekend · 5 sterren · 25+ Reviews) | `rating` in `site.ts` | ⚠️ Echt, met de hand gezet | niet live uit Google |
| alle | Drie beloftes | `heroPromises` | ✅ Echt | 3/3 |
| A | Proeflesformulier (naam, telefoon, e-mail, akkoord) | `LeadForm.vue` → `/api/lead` | ✅ Echt | bestaat, staat al in de hero van de vakpagina's |
| A | Titel en ondertitel van het formulier | `trialCta.title` / `.body` | ✅ Echt | ondertitel is de laatste twee zinnen van `body` |
| A | Vier voordeelkaarten | `features` + `public/img/feature-*.svg` | ✅ Echt | 4/4 |
| B | Vakkaarten (foto, naam, tekst, link) | `subjectCards` | ✅ Echt | 3/3 |
| B | "Kies je vak" | — | ❌ Nieuwe tekst | staat niet in `site.ts` |
| B | "Weet je al wat je zoekt?" | — | ❌ Nieuwe tekst | staat niet in `site.ts` |
| C | Kicker en paragraaf | `teamIntro.title` / `.body` | ✅ Echt | — |
| C | Docent: voornaam, studie, foto | `/api/docenten` (`tutors.ts` als terugval) | ✅ Echt | 28/28 met foto, 28/28 met studie |
| C | Vakken per docent (chips op de kaart) | `tutor.expertise` | ✅ Echt, nieuw op de kaart | 28/28; `TutorCard` toont ze nu niet |
| C | Vrijstaande portretten op linnen (zoals in `team-collage.webp`) | — | ❌ Niet beschikbaar | 0/28; de portalfoto's hebben een muur als achtergrond |
| C | Wie in de hero staat (keuze van 4) | — | ❌ Beslissing nodig | nu de eerste vier uit de vaste volgorde |
| D | Kicker "Al 9 jaar een begrip in de bèta Bijles" | `story.kicker` | ✅ Echt | — |
| D | Uitgelichte reviews (titel, tekst, naam, rol) | `reviews` | ✅ Echt | 5/5 compleet; de tekst van de eerste is ingekort tot vier zinnen |
| D | "Meer google reviews" | link op de huidige homepagina | ✅ Echt | — |
| D | Cijfers (27 · 400+ · 45.000 km) | `stats` | ⚠️ Echt, met de hand gezet | 3/3; de terugvallijst telt 28 docenten, de band zegt 27 |

Bij het uitwerken van een richting krijgt elke ❌ en ⚠️ een besluit: bron
aansluiten, afleiden, tijdelijk invullen of schrappen.
