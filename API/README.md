# API
Deze map bevat de backend van onze cloudfotogalerij. De API verwerkt aanvragen van de frontend en zorgt voor het opslaan, ophalen en verwijderen van foto's.

## Bestanden
- **`app.py`** – Bevat de Python-code, API-endpoints en logica voor het beheren van foto's.
- **`requirements.txt`** – Bevat de benodigde Python-pakketten.

## Python-pakketten
| Pakket | Functie |
|---|---|
| Flask | Webserver en REST API. |
| Flask-CORS | Communicatie tussen frontend en API toestaan. |
| Boto3 | Voorbereiding op communicatie met AWS S3. |

## API endpoints
| Methode | Endpoint | Functie |
|---|---|---|
| GET | `/` | Controleren of de API bereikbaar is. |
| GET | `/health` | Gezondheidscontrole van de API. |
| GET | `/api/photos` | Alle foto's ophalen, eventueel gefilterd en gesorteerd. |
| POST | `/api/photos` | Eén foto uploaden via het multipart-veld `photo`. |
| DELETE | `/api/photos/<filename>` | Een foto verwijderen uit de bestaande opslag. |
| GET | `/api/photos/<filename>/download` | De originele afbeelding downloaden met de oorspronkelijke bestandsnaam. |
| GET | `/uploads/<filename>` | Een afbeelding uit de bestaande opslag weergeven. |

### Queryparameters voor de fotolijst

`GET /api/photos` ondersteunt de volgende optionele queryparameters. Parameters kunnen gecombineerd worden.

| Parameter | Waarden | Beschrijving |
|---|---|---|
| `search` | Tekst | Hoofdletterongevoelige gedeeltelijke overeenkomst met de oorspronkelijke bestandsnaam. |
| `date` | `YYYY-MM-DD` | Komt overeen met de lokale uploaddatum. |
| `sort` | `newest`, `oldest`, `name-asc`, `name-desc` | Sorteervolgorde; standaardwaarde is `newest`. |

Elke foto bevat `id`, `name`, `date`, `uploadedAt`, `url` en `downloadUrl`.

## Foto-opslag
Foto's worden momenteel lokaal opgeslagen in een permanent Docker-volume.

Elke foto krijgt een unieke bestandsnaam om te voorkomen dat bestaande foto's overschreven worden.

Ondersteunde bestandstypes:
- JPG
- JPEG
- PNG
- GIF
- WEBP

De maximale grootte per uploadverzoek bedraagt 10 MB.

Bij het uploaden of verwijderen van meerdere foto's verstuurt de frontend automatisch meerdere afzonderlijke API-verzoeken.

De API is lokaal bereikbaar via http://localhost:5000.

## Testen

Voer vanuit de hoofdmap van de repository de syntaxcontrole uit:

```bash
python3 -m py_compile API/app.py
```

Start de API lokaal:

```bash
cd API
python3 app.py
```

Controleer daarna de endpoints met een browser of `curl`, bijvoorbeeld:

```bash
curl http://localhost:5000/api/photos?sort=newest
curl "http://localhost:5000/api/photos?search=vakantie&date=2026-12-23"
```
