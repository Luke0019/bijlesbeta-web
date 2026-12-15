# Manifest: homepagina, een nieuw blok onder de hero

Hoort bij `homepage-nieuw-blok.html` (2026-12-14). Vier blokken die de
homepagina nu niet heeft, elk gedacht tussen de strook met voordelen en de
vakkenband. Per element: waar de data vandaan komt en of die er al is.

- ✅ Echt: staat in de code of data en kan zo gebruikt worden.
- ⚠️ Soms / afgeleid: bestaat, maar moet bewerkt of gekozen worden.
- ❌ Nieuw: bestaat nog niet; moet geschreven, besloten of gebouwd worden.

De homepagina heeft nu: hero, strook met voordelen, vakken, ons verhaal,
cijfers, team, reviews (carrousel), proefles-blok, veelgestelde vragen.

## A · Stappenplan

| Element | Bron | Status |
|---|---|---|
| Kicker "Zo werkt het", kop "Van aanmelding tot betere cijfers!" | `zoWerktHet.stepsIntro` in `app/data/site.ts` | ✅ |
| Vijf stappen met titel en tekst | `zoWerktHet.steps` | ✅ titels zonder het voorvoegsel "Stap n:" |
| Tekst bij stap 4 | Eerste van drie zinnen uit `steps[3].body` | ⚠️ ingekort; de link "Zo werken pakketten" vervalt |
| Tekeningen | `public/img/stappen/*.svg` | ⚠️ `stap-4-pakket.svg` is volgens de code een tijdelijke tekening |
| "Gemiddeld vijf dagen" boven stap 1 tot 3 | Uit `features` ("Snel een docent") | ⚠️ staat ook al in de strook erboven |
| Knop "Meld je hier aan" | `zoWerktHet.stepsLink` | ✅ |
| "Lees hoe het werkt" | — | ❌ nieuwe tekst; de pagina `/zo-werkt-het` bestaat |

## B · Keuzehulp

| Element | Bron | Status |
|---|---|---|
| "Vind je docent", "Waar loop je op vast?", labels "Vak" en "Niveau" | — | ❌ nieuwe tekst |
| Drie vakken | `subjectCards` / `VAKKEN` in `useVak.ts` | ✅ |
| Drie niveaus | Landingspagina's `vmbo`, `havo`, `vwo` bestaan; het aanmeldformulier vraagt ook naar niveau | ⚠️ het formulier (`LEVEL_OPTIONS`) kent ook "basisschool" en "Anders"; die ontbreken hier |
| "19 / 27 / 24 docenten geven …" | Geteld uit `expertise` in de docentenlijst (`/api/docenten`; hier de vaste lijst van 28 in `app/data/tutors.ts`) | ⚠️ klopt alleen als het portaal de expertises invult |
| Getal per niveau | — | ❌ de docentenlijst kent geen niveau; het getal verandert niet mee |
| Twee vinkjes | `heroPromises[0]` en `features` ("Snel een docent") | ✅ |
| Keuze meenemen naar `/aanmelden` | `useVak` leest `?vak=` al voor de campagnepagina's, maar `SignupForm` vult er niets mee in | ❌ te bouwen: vak en niveau voorinvullen in de wizard |
| Meting van de keuze | — | ❌ een eigen event in `useAnalytics` als je wilt weten wat er gekozen wordt |

## C · Prijs in het kort

| Element | Bron | Status |
|---|---|---|
| Kicker "Tarieven en pakketten", kop "Eerlijk geprijsd" | `pricingIntro` | ✅ |
| Basis €30, Standaard €27, Uitgebreid €25 per uur, uren per periode, korting | `pricingPlans` (`price`, `hoursLabel`, `savingsLabel`) | ✅ volgorde hier omgekeerd: van weinig naar veel uren |
| Standaard uitgelicht | `pricingPlans[].featured` | ✅ |
| "Gratis proefles" | `pricingPlans[].features` | ✅ |
| "Geen inschrijf- of bemiddelingskosten" | Ingekort uit `pricingNotes[5]` | ⚠️ |
| "Losse lessen €36 per uur" | `looseLesson.price` | ⚠️ `looseLesson` wordt bewust klein gehouden: zo min mogelijk leerlingen op losse lessen |
| "Bekijk alle tarieven" | — | ❌ nieuwe tekst; `/tarieven` bestaat |

## D · Ouder aan het woord

| Element | Bron | Status |
|---|---|---|
| Grote review (titel, tekst, naam, rol) | `reviews[2]` | ✅ letterlijk, inclusief "Bijles Beta" zonder accent |
| Twee korte reviews (titel, naam, rol) | `reviews[3]` en `reviews[1]`, alleen de titel | ✅ |
| Welke review groot staat | In het voorbeeld met de hand gekozen | ❌ er is geen veld daarvoor; `featuredReview` wijst naar een andere (die van `/aanmelden`) |
| "Uitstekend", vijf sterren, "25+ Reviews" | `rating` | ✅ |
| "Lees alle reviews" | — | ❌ nieuwe tekst; wijst naar `#reviews` verderop |
| Foto | — | ❌ bewust weggelaten: er is geen foto die bij een review hoort |

## Gemeten in het voorbeeld

Hoogte van het nieuwe blok alleen, voorbeeld op 1302px breed en op 388px:

| | Desktop | Mobiel |
|---|---|---|
| A | 514px | 801px |
| B | 406px | 678px |
| C | 406px | 564px |
| D | 446px | 779px |

## Onderweg gevonden

`comparison.them.points` in `app/data/site.ts` bevat "Anoniem en op afstand"
twee keer achter elkaar (zeven punten tegenover zes bij Bijles Bèta).
`ComparisonTable` print de lijst zoals hij is, dus de regel staat dubbel op
`/over-ons`, `/over-ons/bijles-beta`, `/zo-werkt-het` en `/actie-groningen`.
