# Docker

Deze map bevat de Docker-configuratie van onze cloudfotogalerij. Met Docker kunnen we de frontend en API in aparte containers draaien. Docker Compose zorgt ervoor dat beide containers samen opgebouwd en gestart worden.

## Bestanden

- **`Dockerfile.frontend`** – Bouwt de frontend-container met Nginx als webserver voor HTML, CSS en JavaScript.
- **`Dockerfile.api`** – Bouwt de Python-container, installeert de benodigde pakketten en start de Flask API.
- **`compose.yaml`** – Beheert de containers, poorten en onderlinge afhankelijkheden.
- **`README.md`** – Bevat documentatie over de Docker-configuratie.

## Containers

| Container | Technologie | Poort |
|---|---|---|
| Frontend | Nginx | 8080 |
| API | Python Flask | 5000 |

## Vereisten

- Docker
- Docker Compose
- Git

## Applicatie starten

Voer vanuit de hoofdmap van de repository de volgende commando's uit:

```bash
cd Docker
docker compose up --build -d
```

## Applicatie testen

- Frontend: http://localhost:8080
- API: http://localhost:5000
- Health check: http://localhost:5000/health

## Handige commando's

| Commando | Beschrijving |
|---|---|
| `docker compose up --build -d` | Containers bouwen en starten. |
| `docker compose ps` | Status van de containers bekijken. |
| `docker compose logs -f` | Logs bekijken. |
| `docker compose logs api` | Logs van de API bekijken. |
| `docker compose restart` | Containers herstarten. |
| `docker compose down` | Containers stoppen en verwijderen. |

## Doel

Docker zorgt ervoor dat onze applicatie op verschillende computers en servers in dezelfde omgeving kan draaien. Later willen we deze containers automatisch deployen op AWS met behulp van onze DevOps-tools.
