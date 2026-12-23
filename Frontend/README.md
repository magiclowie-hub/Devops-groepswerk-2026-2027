# Frontend

Deze map bevat de gebruikersinterface van onze cloudfotogalerij. De frontend communiceert met de Python API om foto's te beheren.

## Bestanden
- **`index.html`** – Bevat de structuur en inhoud van de website.
- **`style.css`** – Zorgt voor de vormgeving, kleuren, knoppen en lay-out.
- **`script.js`** – Beheert de functionaliteiten en communicatie met de API.

## Functionaliteiten
- Eén of meerdere foto's selecteren en uploaden.
- Geüploade foto's weergeven in een galerij.
- Gedeeltelijk en hoofdletterongevoelig zoeken op bestandsnaam.
- Filteren op uploaddatum en het datumfilter wissen.
- Sorteren op nieuwste, oudste, bestandsnaam oplopend of bestandsnaam aflopend.
- Foto's openen in een responsieve lightbox en sluiten met de sluitknop, Escape of een klik buiten de afbeelding.
- Originele afbeeldingen downloaden met hun oorspronkelijke bestandsnaam.
- Individuele foto's verwijderen.
- Meerdere foto's handmatig aanvinken en verwijderen.
- Bevestigingsvenster bij het verwijderen.
- Aantal geselecteerde foto's weergeven.
- Statusmeldingen bij succesvolle en mislukte acties.

## Testen

Bouw en start de volledige applicatie met Docker Compose vanuit de hoofdmap van de repository:

```bash
cd Docker
docker compose up --build -d
```

Open http://localhost:8080, upload afbeeldingen en controleer het zoeken, filteren op
datum, sorteren, de lightbox, downloaden en verwijderen. Het API-endpoint voor de
fotolijst kan afzonderlijk gecontroleerd worden met:

```bash
curl "http://localhost:5000/api/photos?search=foto&sort=name-asc"
```

## Technologieën
- HTML
- CSS
- JavaScript
- Nginx

De frontend draait in een Docker-container en is lokaal bereikbaar via http://localhost:8080.
