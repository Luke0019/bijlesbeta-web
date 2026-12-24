# SEO en AEO: stand en plan

Onderzoek van 16 december 2026, gericht op ouders die bijles zoeken in
Groningen en Utrecht. Cijfers komen uit Search Console (via de koppeling in
PostHog, project "Bijles Beta", data t/m 13 december 2026) en uit PostHog
zelf. Zoekvolumes zijn niet gemeten: er is geen zoekwoordtool gebruikt, alle
vertoningen zijn de eigen Search Console-cijfers.

**Hermeten: rond 13 januari 2027** (vier weken na dit onderzoek), en opnieuw
vier weken nadat deze wijzigingen live staan.

## Diagnose

### Bereikbaar

- `robots.txt` open, sitemap 83 URL's, tekst staat zonder JavaScript in de
  HTML. `check-site.py` gaf 0 meldingen.
- `www` en `http` gaan in één 301 naar `https://bijlesbeta.nl`.
- De zoekrobots van OpenAI, Bing, Perplexity en Anthropic krijgen 200.
- Vier verdwenen docentprofielen gaven 404 en kregen nog vertoningen en
  klikken (één ervan 28 vertoningen en 4 klikken in 90 dagen).
- In Search Console staan nog ongeveer twintig oude sitemaps van de
  WordPress-site, met fouten. Alleen `https://bijlesbeta.nl/sitemap.xml` hoort
  er te staan.
- `/llms.txt` bestaat niet en is niet nodig: Google zegt het te negeren.

### Eigen cijfers

Klikken en vertoningen per maand (Google, web):

| Maand | Klikken | Vertoningen |
| --- | --- | --- |
| juni 2026 | 131 | 15.262 |
| juli 2026 | 73 | 11.749 |
| augustus 2026 | 119 | 12.039 |
| september 2026 | 149 | 14.106 |
| oktober 2026 | 176 | 14.679 |
| november 2026 | 186 | 15.883 |

Van de klikken in de laatste 90 dagen kwamen er 91 van de eigen naam.

Pagina's, laatste 90 dagen:

| Pagina | Klikken | Vertoningen | Gem. positie |
| --- | --- | --- | --- |
| `/` | 229 | 17.625 | 21,0 |
| `/bijles-aan-huis-utrecht/` | 35 | 1.521 | 14,8 |
| `/over-ons/` | 27 | 974 | 6,7 |
| `/kennisbank/kruistabel/` | 18 | 4.419 | 8,2 |
| `/tarieven/` | 13 | 1.161 | 54,3 |
| `/bijles-wiskunde-groningen/` | 11 | 3.788 | 45,8 |
| `/bijles-aan-huis-groningen/` | 8 | 4.805 | 20,5 |
| `/examentraining/` | 4 | 1.270 | 26,7 |
| `/bijles-scheikunde-groningen/` | 2 | 607 | 59,9 |
| `/bijles-natuurkunde-groningen/` | 1 | 1.150 | 30,1 |
| `/bijles-wiskunde-b-groningen/` | 0 | 13 | - |

Wat daaruit volgt:

- **De homepage draagt Groningen.** Zij staat rond positie 3 tot 5 op "bijles
  groningen" en rond 3 op "bijles wiskunde groningen". De eigen
  wiskundepagina staat voor die laatste term op 13.
- **De ene Utrecht-pagina levert van alle landingspagina's het meeste op**:
  35 klikken en 2 aanmeldingen, met positie 9 tot 18 op "bijles (wiskunde)
  utrecht". Haar intro was placeholdertekst.
- **Kostenvragen** ("tarief bijles", "bijles prijs per uur", "kosten bijles
  wiskunde") komen op `/tarieven/` uit op positie 45 tot 67.
- **Oudervragen** (kiezen, vergoeding, wel of geen bijles) hadden geen pagina.

Uit organisch zoeken kwamen in 90 dagen 11 aanmeldingen: 8 via de homepage, 2
via de Utrecht-pagina en 1 via natuurkunde Groningen. Uit AI-assistenten
kwamen 14 bezoeken.

De advertenties landen op `/actie-groningen/`, `/openingsactie-utrecht/` en
`/bijles-in-utrecht/`. Die pagina's zijn `noindex` en vallen buiten dit plan.

**De knik van 19–20 november.** De gemiddelde positie op "bijles groningen"
zakt in Search Console van ongeveer 3 naar ongeveer 47, terwijl de vertoningen
verdrievoudigen. De homepage zelf staat onveranderd (4,8 naar 4,5) en de
klikken per week zijn stabiel. Wat erbij kwam, zijn vertoningen van diepe
pagina's op positie 40 tot 90, vermoedelijk geautomatiseerde zoekopdrachten.
Dat is niet te bewijzen; het is wel de reden om bij het hermeten naar de
positie per pagina te kijken en niet naar het gemiddelde per zoekterm.

### Begrijpelijk

- De bedrijfsgegevens voor zoekmachines noemden alleen Groningen als
  werkgebied.
- Utrecht werd op geen enkele pagina buiten de eigen pagina's genoemd of
  gelinkt.
- `/bijles-aan-huis/` en `/bijles-aan-huis-groningen/` hebben dezelfde tekst;
  de eerste heeft geen beschrijving.

### Vermeldingen buiten de site

Bijna geen. Trustpilot-profiel zonder reviews, Telefoonboek onder een andere
naam en een ander adres (Hofstraat 24-a), vier schrijfwijzen van de naam,
Utrecht nergens genoemd. Het Google Bedrijfsprofiel was van buitenaf niet te
controleren. Op u-pas.nl is Bijles Bèta niet gevonden tussen de aanbieders
(het zoekfilter daar werkte niet goed, dus niet uitgesloten).

## Wat er nodig is

| # | Actie | Laag | Bewijs | Wie | Stand |
| --- | --- | --- | --- | --- | --- |
| 1 | Verdwenen docentprofielen 301 naar Onze docenten | Bereikbaar | 404 met klikken | gebouwd | klaar |
| 2 | Utrecht-pagina's per vak | Inhoud | Utrecht-pagina op 9–18 met één pagina | gebouwd | klaar |
| 3 | Utrecht-pagina: echte intro, links naar vakken en U-pas, eigen vragen | Inhoud | placeholdertekst | gebouwd | klaar |
| 4 | Utrecht in bedrijfsgegevens, footer en homepage | Begrijpelijk | nergens genoemd | gebouwd | klaar |
| 5 | Plat antwoord op "wat kost bijles" op Tarieven | Inhoud | positie 45–67 | gebouwd | klaar |
| 6 | Rubriek "Voor ouders" met vijf artikelen | Inhoud | geen pagina voor deze vragen | gebouwd | nalezen door eigenaar |
| 7 | AI-cijfers uit Search Console in PostHog | Eigen cijfers | niet gemeten | gedaan | eerste sync afwachten |
| 8 | Oude sitemaps verwijderen in Search Console | Bereikbaar | ±20 oude sitemaps met fouten | eigenaar (login) | open |
| 9 | Google Bedrijfsprofiel: Utrecht als servicegebied, reviews vragen | Vermeldingen | Utrecht nergens extern | eigenaar (login) | open |
| 10 | Bing Webmaster Tools en Bing Places | Vermeldingen | Copilot en ChatGPT zoeken via Bing | eigenaar (login) | open |
| 11 | Vermelding op u-pas.nl controleren | Vermeldingen | `/u-pas/` belooft betalen met tegoed | eigenaar | open |
| 12 | Telefoonboek en Trustpilot op orde | Vermeldingen | andere naam, ander adres, 0 reviews | eigenaar | open |
| 13 | `/bijles-aan-huis/` samenvoegen met `/bijles-aan-huis-groningen/` | Begrijpelijk | identieke tekst | beslissing | open |
| 14 | Groningse vakpagina's eigen inhoud geven | Inhoud | wiskundepagina op 13, homepage op 3 | beslissing | open |

## Zoekthema's

| Thema | Voorbeelden | Wie staat er | Pagina | Stand |
| --- | --- | --- | --- | --- |
| Bijles + stad | bijles groningen, bijles utrecht | ketens met stadspagina's | `/`, `/bijles-aan-huis-utrecht/` | Groningen staat, Utrecht aangevuld |
| Vak + Utrecht | bijles wiskunde b utrecht | sjabloonpagina's, marktplaatsen | vier nieuwe pagina's | nieuw |
| Vak + Groningen | bijles natuurkunde groningen | ketens | bestaande vakpagina's | verbeteren (beslissing) |
| Vak + klas | bijles wiskunde b vwo 5 | ketens | lijst per leerjaar op de Utrecht-vakpagina's | nieuw |
| Kosten | wat kost bijles per uur | ketens, blogs | `/tarieven/`, `/kennisbank/wat-kost-bijles/` | nieuw |
| Vergoeding | bijles vergoeding, stichting leergeld bijles | landelijke uitleg | `/kennisbank/vergoeding-bijles/`, `/u-pas/` | nieuw |
| Kiezen | wiskunde a of b, bijles of huiswerkbegeleiding, helpt bijles | ketens | drie artikelen in Voor ouders | nieuw |
| Examen | examentraining groningen | landelijke trainers | `/examentraining/` | verbeteren (beslissing) |
| Dorpen en wijken | bijles zeist, bijles haren | ketensjablonen | geen | niet doen |
| Huiswerkbegeleiding | huiswerkbegeleiding groningen | instituten met vestigingen | alleen het uitlegartikel | niet doen |

## Wat er gebouwd is (branch `claude/seo-aeo-ouders`)

Nieuwe pagina's:

- `/bijles-wiskunde-utrecht/`, `/bijles-wiskunde-b-utrecht/`,
  `/bijles-natuurkunde-utrecht/`, `/bijles-scheikunde-utrecht/`. Elk met eigen
  tekst, een lijst per leerjaar, links naar de kennisbank en eigen vragen
  (waar, wat kost het, U-pas, wie geeft les).
- `/kennisbank/category/voor-ouders/` met vijf artikelen:
  `wat-kost-bijles`, `vergoeding-bijles`, `wiskunde-a-of-b`,
  `heeft-mijn-kind-bijles-nodig`, `bijles-of-huiswerkbegeleiding`. Elk opent
  met een alinea die de vraag beantwoordt en los te lezen is.

Korte aanvullingen op bestaande pagina's:

- `/bijles-aan-huis-utrecht/`: de placeholder-intro vervangen, een alinea met
  links naar de vakpagina's en de U-pas, en de Utrecht-vragen in plaats van de
  algemene.
- `/tarieven/`: onder de prijsladder één alinea die de prijzen als zin zegt.
- Homepage: één regel onder de vakken die naar Utrecht wijst.
- Footer: "Bijles in Utrecht" in de kolom Vakken.
- Bedrijfsgegevens (JSON-LD): Utrecht als tweede werkgebied.
- `/examentraining/`: typefout in de beschrijving ("nodigt").

Techniek:

- Een docentprofiel dat ooit bestond en nu verborgen is, geeft een 301 naar
  `/over-ons/onze-docenten/`. Een adres dat nooit bestond blijft 404.
- Prijzen in de nieuwe teksten worden uit `pricingPlans` en `looseLesson`
  gelezen, niet overgetypt.

Niet aangeraakt: titels van bestaande pagina's, de advertentiepagina's, het
hoofdmenu en de Groningse vakpagina's.

## Bronnen voor feiten over anderen

Gelezen op 16 december 2026. Herlees ze voordat je een artikel aanpast.

| Feit | Bron |
| --- | --- |
| Studiekosten niet aftrekbaar sinds 1 januari 2022 | belastingdienst.nl, "Zijn mijn studiekosten aftrekbaar" |
| U-pas: gemeenten, wie hem krijgt, tegoed besteden | u-pas.nl |
| Leergeld Utrecht vergoedt bijles "soms", via vaste aanbieders, met bericht van mentor | leergeldutrecht.nl/aanvraag-doen/aanvraag-huiswerkbegeleiding/ |
| Stadjerspas: inkomen tot 120% bijstandsnorm | stadjerspas.nl/veelgestelde-vragen/ |
| Gratis huiswerkbegeleiding VO met Stadjerspas | gemeente.groningen.nl/extra-regelingen-voor-jeugd-en-opvoeding |
| Leergeld Groningen: laptop en grafische rekenmachine, geen bijles | leergeldgroningen.nl |
| Wiskunde per profiel | rijksoverheid.nl, "Hoe zit de havo / het vwo in elkaar" |

Bedragen (U-pas-tegoed, inkomensgrenzen) staan bewust niet in de artikelen:
ze veranderen per jaar en de bron is daar zelf niet eenduidig over.

## Niet doen, en waarom

- **Een pagina per dorp of wijk.** Pagina's die alleen in plaatsnaam
  verschillen vallen onder Googles spambeleid voor doorway-pagina's.
- **`llms.txt`.** Google negeert het en geen assistent zegt het te gebruiken.
- **Sterren in Google via eigen reviews.** Reviews die een bedrijf zelf
  beheert komen daar niet voor in aanmerking.
- **De homepagetitel aanpassen voor Utrecht.** Die draagt de Groningse
  posities.
- **Achter "huiswerkbegeleiding" of "examentraining utrecht" aan.** Daar staan
  instituten met vestigingen; een bijlesbureau wint dat niet met een pagina.
- **Een tweede Google Bedrijfsprofiel voor Utrecht** zolang daar geen bemande
  vestiging is. Google staat voor een bedrijf zonder vestiging één profiel
  toe, met servicegebieden.

## Beslissingen voor de eigenaar

1. **De vijf ouderartikelen nalezen.** Ze staan onder de naam "Bijles Bèta".
   Onder de naam van een docent of de oprichter wegen ze zwaarder, maar alleen
   als die persoon ze gelezen heeft.
2. **U-pas.** De site zegt dat je met U-pas-tegoed kunt betalen; op u-pas.nl
   was de vermelding niet te vinden. Klopt het nog?
3. **Utrecht-feiten.** De nieuwe pagina's zeggen alleen wat al elders op de
   site stond: aan huis, universitaire bèta-studenten, met U-pas op Utrecht
   Science Park. Omliggende plaatsen (De Bilt, Zeist, Houten, Nieuwegein)
   staan er niet in, omdat nergens vastligt of jullie daar komen.
4. **`/bijles-aan-huis/` samenvoegen** met de Groningse versie (punt 13).
5. **Groningse vakpagina's en examentraining** aanscherpen (punt 14). Buiten
   deze ronde gehouden, omdat de opdracht "alleen nieuwe pagina's en korte
   aanvullingen" was.

## Wat niet te meten was

- Zoekvolumes (geen zoekwoordtool).
- De volgorde van concurrenten in Google.nl: de gebruikte zoektool geeft geen
  Nederlandse lokale resultaten.
- Het Google Bedrijfsprofiel en Bing Webmaster Tools (alleen met login).
- Vertoningen in AI-antwoorden: de AI-tabellen uit Search Console zijn op 16
  december 2026 aangezet en moeten nog voor het eerst gesynchroniseerd worden.
  Ze heten `googlesearchconsole.search_analytics_by_date_generative_ai`, met
  varianten per pagina, land en apparaat. Google geeft daarbij geen
  zoekvragen en geen positie.

## Nulmeting AI-antwoorden

Nog niet gedaan: dat kan alleen met de hand. Stel elke vraag drie keer in
ChatGPT (met zoeken aan) en in de AI-modus van Google, en noteer of Bijles
Bèta genoemd wordt en welke bronnen erbij staan.

1. Welke bijles wiskunde in Groningen raad je aan voor een havo 4-leerling?
2. Waar vind ik bijles wiskunde B in Utrecht aan huis?
3. Wat kost bijles wiskunde per uur?
4. Kan ik bijles betalen met mijn U-pas?
5. Wordt bijles vergoed in Groningen?
6. Mijn kind staat een 4 voor natuurkunde, wat nu?
7. Moet mijn kind wiskunde A of B kiezen?
8. Wat is het verschil tussen bijles en huiswerkbegeleiding?
9. Wie geeft bijles scheikunde in Utrecht?
10. Wat is een goed bijlesbureau voor bètavakken in Groningen?
