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

## API-endpoints
| Methode | Endpoint | Functie |
|---|---|---|
| GET | `/` | Controleren of de API bereikbaar is. |
| GET | `/health` | Gezondheidscontrole van de API. |
| GET | `/api/photos` | Alle foto's ophalen. |
| POST | `/api/photos` | Een foto uploaden. |
| DELETE | `/api/photos/<filename>` | Een foto verwijderen. |
| GET | `/uploads/<filename>` | Een opgeslagen foto weergeven. |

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

## Toekomstige uitbreiding
De lokale foto-opslag zal later vervangen worden door AWS S3.

De API is lokaal bereikbaar via http://localhost:5000.
