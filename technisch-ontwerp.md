# Technisch ontwerp: gemeentewebsite

| | |
| --- | --- |
| **Naam** | _Fynn Tervoort_ |
| **Klas** | _SD3B_ |
| **Versie** | 0.1 (eerste versie) |
| **Datum** | 11 december 2026 |

## 1. Inleiding

Ik maak een website waarop inwoners informatie van de gemeente kunnen vinden: schema's, activiteiten, artikelen, documenten en contactgegevens. De website wordt eerst voor de telefoon ontworpen (mobile-first) en voldoet aan WCAG 2.1 AA.

Inwoners kunnen op de website alleen informatie bekijken. Online zaken regelen, zoals een paspoort aanvragen, hoort er niet bij.

- [Wireframe in Figma](https://www.figma.com/design/YL5L5DVRO5JK7SSIRLPtUZ/Gemeente-website---wireframe-mobile-first?node-id=0-1&t=QnBDKjbXSUGrDao0-1)
- [User stories in Trello](https://trello.com/b/OwbQsSrq/web-keuzendeel-gemeentewebsite)

## 2. Technieken

| Techniek | Waarvoor |
| --- | --- |
| HTML | De opbouw van de pagina's |
| CSS | De vormgeving, verschillende schermformaten en dark mode |
| JavaScript | Het menu en het tonen van de informatie |
| JSON | Het opslaan van de informatie |
| Git en GitHub | Versiebeheer |
| VS Code met Live Server | De website bouwen en lokaal bekijken |


## 3. Pagina's

```mermaid
flowchart TD
    Home["Home"] --> Schemas["Schema's"]
    Home --> Activiteiten["Activiteiten"]
    Home --> Artikelen["Artikelen"]
    Home --> Documenten["Documenten"]
    Home --> Contact["Contact"]
    Artikelen --> Artikel["Eén artikel"]
```

| Pagina | Bestand | Wat staat erop? |
| --- | --- | --- |
| Home | `index.html` | Welkomsttekst, tegels naar de andere pagina's en de nieuwste artikelen |
| Schema's | `schemas.html` | Tabellen, bijvoorbeeld openingstijden en afvalkalender |
| Activiteiten | `activiteiten.html` | Kaarten met datum, tijd en locatie |
| Artikelen | `artikelen.html` | Kaarten met afbeelding, datum en titel |
| Eén artikel | `artikel.html?id=1` | Het hele artikel; het `id` bepaalt welk artikel |
| Documenten | `documenten.html` | Lijst met pdf-bestanden |
| Contact | `contact.html` | Telefoon, e-mail, adres en openingstijden |

### Nog aanpassen in het wireframe

- **Documenten** ontbreekt nog.
- **Direct regelen** en de onderwerpen in het menu gaan over zaken regelen. Die worden vervangen door links naar de vijf soorten informatie.
- **Nieuws** wordt Artikelen, **Evenementen** wordt Activiteiten en **Afvalkalender** komt onder Schema's.
- **De zoekbalk** is een extra, voor als er tijd over is.
- **De links onderaan**, zoals Werken bij en Cookies, vervallen als er geen pagina voor komt.
- **Een ontwerp voor grote schermen** ontbreekt nog.

## 4. Mappenstructuur

```text
Web-keuzendeel/
├── index.html
├── includes/
│   ├── schemas.html
│   ├── activiteiten.html
│   ├── artikelen.html
│   ├── artikel.html
│   ├── documenten.html
│   └── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── data/
│   └── data.json
├── img/
└── documenten/
```

## 5. Data

Alle informatie staat in `data/data.json`. Om iets te veranderen hoef ik de HTML niet aan te passen.

```json
{
  "schemas": [
    {
      "id": 1,
      "titel": "Openingstijden stadsloket",
      "regels": [
        { "dag": "Maandag", "tekst": "8.00 - 18.00 uur" },
        { "dag": "Dinsdag", "tekst": "8.00 - 18.00 uur" }
      ]
    }
  ],
  "activiteiten": [
    {
      "id": 1,
      "titel": "Kerstmarkt",
      "datum": "2026-12-19",
      "tijd": "14:00",
      "locatie": "Marktplein",
      "beschrijving": "Kerstmarkt in het centrum."
    }
  ],
  "artikelen": [
    {
      "id": 1,
      "titel": "Nieuwe openingstijden van het stadsloket",
      "datum": "2026-12-12",
      "afbeelding": "img/stadsloket.jpg",
      "alt": "De ingang van het stadsloket",
      "tekst": "Tijdens de feestdagen is het stadsloket korter open."
    }
  ],
  "documenten": [
    {
      "id": 1,
      "titel": "Afvalkalender 2027",
      "bestand": "documenten/afvalkalender-2027.pdf"
    }
  ],
  "contact": {
    "telefoon": "14 0XX",
    "email": "info@gemeente.example",
    "adres": "Raadhuisplein 1",
    "openingstijden": "ma t/m vr 8.00 - 18.00 uur"
  }
}
```

- **`id`**: elk item heeft een eigen nummer. Daarmee vindt `artikel.html` het juiste artikel.
- **`datum`**: altijd als `JJJJ-MM-DD`, zodat ik op datum kan sorteren. Op de website staat "19 december 2026".
- **`alt`**: beschrijft de afbeelding voor mensen die een schermlezer gebruiken.

## 6. Werking

```mermaid
flowchart LR
    A["Pagina opent"] --> B["script.js haalt data.json op"]
    B -->|gelukt| C["Voor elk item een kaart maken"]
    C --> D["Kaarten tonen"]
    B -->|mislukt| E["Foutmelding tonen"]
```

Elke pagina heeft een naam in de HTML, bijvoorbeeld `<body data-pagina="activiteiten">`. Daaraan ziet `script.js` welke informatie er getoond moet worden.

| Functie | Wat doet hij? |
| --- | --- |
| `laadData()` | Haalt `data.json` op met `fetch` en controleert of dat gelukt is |
| `toonActiviteiten()`, `toonArtikelen()`, enzovoort | Kopieert voor elk item een HTML-`<template>` en vult die in |
| `toonFout()` | Toont een duidelijke melding als iets niet lukt |
| `formatDatum()` | Maakt van `2026-12-19` "19 december 2026" |
| `wisselMenu()` | Opent en sluit het menu op kleine schermen |

**Veiligheid:** ik zet tekst op de pagina met `textContent` en niet met `innerHTML`. Zo kan er geen ongewenste code worden uitgevoerd.

**Let op:** `fetch` werkt niet als je het HTML-bestand dubbelklikt. Daarom gebruik ik Live Server.

## 7. Vormgeving

### Kleuren

De kleuren staan als variabelen bovenaan `style.css`. Dark mode verandert alleen die variabelen.

| Variabele | Gebruik | Licht | Donker |
| --- | --- | --- | --- |
| `--achtergrond` | Achtergrond van de pagina | `#FFFFFF` | `#121212` |
| `--vlak` | Kaarten en footer | `#F2F2F2` | `#242424` |
| `--tekst` | Gewone tekst | `#1A1A1A` | `#F2F2F2` |
| `--tekst-zacht` | Datums en bijschriften | `#595959` | `#BFBFBF` |
| `--rand` | Randen van knoppen en velden | `#767676` | `#8C8C8C` |
| `--accent` | Rood voor knoppen en links | `#C00000` | `#FF6B6B` |
| `--op-accent` | Tekst op een rode knop | `#FFFFFF` | `#121212` |

In dark mode is het rood lichter, omdat donkerrood op zwart te weinig contrast heeft (3,2:1).

### Lettertype

Inter, met `system-ui` als reserve. De gewone tekst is 1 rem (16 px). Ik gebruik `rem`, zodat de tekst meegroeit als iemand in de browser een groter lettertype instelt.

### Schermformaten

| Scherm | Kaarten | Menu |
| --- | --- | --- |
| Telefoon (tot 600 px) | 1 kolom | Menuknop |
| Tablet (600 tot 960 px) | 2 kolommen | Menuknop |
| Computer (vanaf 960 px) | 3 kolommen | Altijd zichtbaar |

### Eigen stijl

De websites mogen niet op elkaar lijken en niet saai zijn.

- **Naam en logo van de gemeente:** _zelf invullen_
- **Dit maakt mijn ontwerp anders:** _zelf invullen, bijvoorbeeld een opvallende hero, vorm of animatie_

## 8. Toegankelijkheid

| Onderdeel | Hoe los ik het op? | WCAG |
| --- | --- | --- |
| Afbeeldingen | Elke afbeelding met betekenis krijgt een alt-tekst | 1.1.1 |
| Opbouw | `header`, `nav`, `main`, `footer` en koppen in de juiste volgorde | 1.3.1 |
| Contrast van tekst | Minimaal 4,5:1 | 1.4.3 |
| Klein scherm | Geen horizontaal scrollen bij 320 px breed | 1.4.10 |
| Toetsenbord | Alles werkt met Tab en Enter | 2.1.1 |
| Skiplink | Een link "Naar de inhoud" bovenaan elke pagina | 2.4.1 |
| Focus | Je ziet welke knop of link is geselecteerd | 2.4.7 |
| Taal | `<html lang="nl">` | 3.1.1 |
| Menuknop | `aria-expanded` geeft aan of het menu open is | 4.1.2 |

**Dark mode** volgt automatisch de systeeminstelling met `@media (prefers-color-scheme: dark)`. WCAG verplicht dit niet, maar het is een wens van de klant.

### Contrast

| Combinatie | Licht | Donker |
| --- | --- | --- |
| Tekst op achtergrond | 17,4:1 | 16,7:1 |
| Tekst op vlak | 15,5:1 | 13,8:1 |
| Zachte tekst op vlak | 6,2:1 | 8,4:1 |
| Rood op achtergrond | 6,4:1 | 6,7:1 |
| Rood op vlak | 5,7:1 | 5,5:1 |
| Tekst op rode knop | 6,4:1 | 6,7:1 |

## 9. Testen

| Nr. | Test | Verwacht resultaat | Resultaat |
| --- | --- | --- | --- |
| 1 | Open elke pagina | De juiste informatie uit `data.json` staat erop | |
| 2 | Geef `data.json` tijdelijk een andere naam | Er komt een duidelijke foutmelding | |
| 3 | Open `artikel.html?id=999` | "Artikel niet gevonden" | |
| 4 | Open en sluit het menu op een telefoon | Het menu werkt | |
| 5 | Zet het systeem op donker | De website wordt donker | |
| 6 | Gebruik alleen Tab en Enter | Alles is bereikbaar en de focus is zichtbaar | |
| 7 | Maak het scherm 320 px breed | Je hoeft niet horizontaal te scrollen | |
| 8 | Controleer elke pagina met WAVE, licht en donker | Geen fouten | |
| 9 | Controleer elke pagina met de W3C-validator | Geen fouten | |
| 10 | Open de website in Chrome, Firefox en Edge | De website werkt overal | |

## 10. Bouwvolgorde

- [ ] Wireframe aanpassen (zie hoofdstuk 3)
- [ ] HTML en CSS van de homepage voor de telefoon, met vaste tekst
- [ ] `data.json` maken en de pagina Activiteiten laten werken
- [ ] De andere pagina's op dezelfde manier maken
- [ ] Tablet, computer en dark mode
- [ ] Testen en fouten oplossen

## 11. Vragen aan de klant

- Welke schema's moeten er precies op de website komen?
- Is een e-mailadres bij Contact genoeg, of moet er een formulier komen?
