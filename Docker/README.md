# Docker
Deze map bevat de Docker-configuratie van onze cloudfotogalerij. Docker zorgt ervoor dat de frontend en API in afzonderlijke containers draaien.

Docker Compose beheert beide containers en de permanente foto-opslag.

## Bestanden
- **`Dockerfile.frontend`** – Bouwt de frontend-container met Nginx.
- **`Dockerfile.api`** – Bouwt de Python-container, installeert de benodigde pakketten en start de Flask API.
- **`compose.yaml`** – Beheert de containers, poorten, afhankelijkheden en opslagvolumes.

## Containers
| Container | Technologie | Lokale poort |
|---|---|---|
| Frontend | Nginx | 8080 |
| API | Python Flask | 5000 |

## Permanente opslag
Het Docker-volume `photos` wordt gebruikt om foto's permanent lokaal te bewaren.

Dit volume wordt gekoppeld aan `/app/uploads` in de API-container.

Hierdoor blijven foto's behouden wanneer containers gestopt, verwijderd of opnieuw opgebouwd worden.

## Vereisten
- Docker
- Docker Compose
- Git

## Applicatie starten
Voer vanuit de hoofdmap van de repository uit:

```bash
cd Docker
sudo docker compose up --build -d
```

## Applicatie testen
- Frontend: http://localhost:8080
- API: http://localhost:5000
- Health check: http://localhost:5000/health

## Handige commando's
| Commando | Functie |
|---|---|
| `sudo docker compose up --build -d` | Containers bouwen en starten. |
| `sudo docker compose ps` | Status van containers bekijken. |
| `sudo docker compose logs -f` | Live logs bekijken. |
| `sudo docker compose logs api` | API-logs bekijken. |
| `sudo docker compose restart` | Containers herstarten. |
| `sudo docker compose down` | Containers stoppen en verwijderen. |
| `sudo docker volume ls` | Docker-volumes bekijken. |

## Nieuwe code testen
```bash
git pull
sudo docker compose up --build -d
```

## Permanente opslag testen
Upload enkele foto's en voer daarna uit:

```bash
sudo docker compose down
sudo docker compose up -d
```

Controleer vervolgens of de foto's nog aanwezig zijn.

## Waarschuwing
Gebruik `docker compose down -v` niet wanneer je de opgeslagen foto's wilt behouden. Dit commando verwijdert ook het opslagvolume.

## Toekomstige uitbreiding
De Docker-containers zullen later automatisch gedeployed worden op AWS met behulp van onze DevOps-tools.
