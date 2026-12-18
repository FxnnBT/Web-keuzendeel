# Web-keuzendeel: gemeentewebsite

Een informatieve website voor de gemeente, mobile-first ontworpen.

## Links

- **Wireframe:** [Figma](https://www.figma.com/design/YL5L5DVRO5JK7SSIRLPtUZ/Gemeente-website---wireframe-mobile-first?node-id=0-1&t=QnBDKjbXSUGrDao0-1)
- **User stories:** [Trello](https://trello.com/b/OwbQsSrq/web-keuzendeel-gemeentewebsite)
- **Technisch ontwerp:** [technisch-ontwerp.md](technisch-ontwerp.md)

## Planning

| Wanneer | Wat |
| --- | --- |
| Deze week (week 50) | Technisch ontwerp af |
| Na de kerstvakantie | Website werkend |
| 14 januari | CGI |

## Stand van zaken

Bijgewerkt op 18 december 2026.

### Vandaag gedaan

- **Wireframe uitgebreid:** een [desktopversie in Figma](https://www.figma.com/design/YL5L5DVRO5JK7SSIRLPtUZ/Gemeente-website---wireframe-mobile-first?node-id=24-153) van de homepage, het menu en het paginasjabloon.
- **Wireframe omgezet naar code:** de layout komt uit Figma. De inhoud, kleuren en schermformaten komen uit het technisch ontwerp. Er is geen automatische export gebruikt: de layout is nagebouwd in HTML en CSS.
- **Pijltje in het menu:** staat als los bestand in `img/pijl.svg`, in plaats van in elke HTML-pagina.

Het desktopwireframe en de eerste versie van de HTML, CSS en JavaScript zijn gemaakt met hulp van AI.

### Wat werkt

- Homepage met vaste tekst
- Menu: op telefoon en tablet met een menuknop, op de computer altijd zichtbaar
- Header, titel en footer op alle zeven pagina's
- Telefoon, tablet (vanaf 600 px) en computer (vanaf 960 px)
- Dark mode op basis van de systeeminstelling
- Skiplink, zichtbare focus en bediening van het menu met het toetsenbord

### Wat nog niet werkt

- [ ] Informatie uit `data.json` laden: de artikelen op de homepage zijn nog vaste tekst
- [ ] Inhoud op de zes andere pagina's: daar staat nu een leeg vak
- [ ] Artikel 2 staat op de homepage, maar nog niet in `data.json`
- [ ] Logo, iconen en foto's: nu grijze vlakken
- [ ] De pdf's waar `data.json` naar verwijst
- [ ] Wireframes gelijktrekken met het technisch ontwerp: daar staan "Direct regelen" en de oude menu-onderwerpen nog in
- [ ] Naam en eigen stijl van de gemeente kiezen
- [ ] Testplan uit het technisch ontwerp uitvoeren

## Lokaal bekijken

Open de map in VS Code en start `index.html` met Live Server. Dubbelklikken op het bestand werkt straks niet meer, omdat `fetch` dan `data.json` niet kan laden.

## Eisen van de klant

### Inhoud

De website toont informatie:

- Schema's
- Activiteiten
- Contact
- Artikelen
- Documenten

De informatie mag uit een JSON-bestand komen.

### Vormgeving

- Kleuren van de gemeente: rood, wit en zwart
- Huisstijl niet te ingewikkeld, maar ook niet saai
- De websites mogen niet op elkaar lijken
- De focus ligt op de visuele delen

### Toegankelijkheid

- Voldoet aan WCAG 2.1 AA, onder andere met een goed leesbaar lettertype
- Dark mode, automatisch op basis van de systeeminstelling

### Beoordeling

- Het gaat vooral om de code
