# Docker

## Beschrijving

Deze map bevat de Docker-configuratie van onze cloudfotogalerij.
Docker zorgt ervoor dat de frontend en API in afzonderlijke
containers draaien.

Docker Compose beheert de containers, netwerkverbindingen,
poorten en permanente foto-opslag.

## Bestanden

| Bestand | Functie |
|---|---|
| `Dockerfile.frontend` | Bouwt de frontend-container met Nginx. |
| `Dockerfile.api` | Bouwt de Python Flask API-container. |
| `compose.yaml` | Beheert de containers, poorten en volumes. |
| `README.md` | Documentatie en installatiehandleiding. |

## Architectuur

| Onderdeel | Technologie | Poort |
|---|---|---|
| Frontend | Nginx, HTML, CSS en JavaScript | 8080 |
| Backend | Python Flask | 5000 |
| Opslag | Docker-volume | N.v.t. |

De frontend communiceert met de Python API.
De API verwerkt de foto's en bewaart deze in een Docker-volume.

## 1. Vereisten

- Linux, (Windows of macOS: niet getest)
- Docker
- Docker Compose
- Git
- Webbrowser
- Internetverbinding voor de eerste installatie

Een AWS-account is momenteel niet nodig.

Windows en macOS als Docker-host zijn nog niet getest.

## 2. Docker installeren

### CachyOS / Arch Linux

```bash
sudo pacman -Syu
sudo pacman -S docker docker-compose git
sudo systemctl enable --now docker
```

Herstart indien nodig de computer na een kernelupdate.

### Ubuntu

```bash
sudo apt update
sudo apt install docker.io docker-compose-v2 git
sudo systemctl enable --now docker
```

De beschikbaarheid van het Compose-pakket hangt af van
de gebruikte Ubuntu-versie.

### Debian

Volg de officiële installatiehandleiding:

https://docs.docker.com/engine/install/debian/

### Windows / macOS

Installeer Docker Desktop:

https://www.docker.com/products/docker-desktop/

Start Docker Desktop voordat je verdergaat.

## 3. Docker controleren

```bash
docker --version
docker compose version
```

Test Docker op Linux:

```bash
sudo docker run --rm hello-world
```

## 4. Project downloaden

### Nieuwste release

```bash
git clone --branch <vx.x> https://github.com/magiclowie-hub/Devops-groepswerk-2026-2027.git
cd Devops-groepswerk-2026-2027
```
verander <vx.x> naar de correcte versie die je wilt gebruiken

### Nieuwste ontwikkelingsversie

```bash
git clone https://github.com/magiclowie-hub/Devops-groepswerk-2026-2027.git
cd Devops-groepswerk-2026-2027
```

## 5. Applicatie bouwen en starten

Open een terminal in de projectmap.

```bash
cd Docker
sudo docker compose up --build -d
```

Gebruik na wijzigingen altijd `--build`, zodat de nieuwe frontend- en API-code
in de Docker-images wordt opgenomen. Vernieuw daarna de browser volledig met
`Ctrl + Shift + R`.

Op Windows en macOS kan `sudo` weggelaten worden.

Bij de eerste installatie worden de benodigde Docker-images
automatisch gedownload.

## 6. Containers controleren

```bash
sudo docker compose ps
```

Beide containers moeten actief zijn.

Alle actieve Docker-containers bekijken:

```bash
sudo docker ps
```

## 7. Applicatie lokaal openen

| Onderdeel | URL |
|---|---|
| Fotogalerij | http://localhost:8080 |
| Python API | http://localhost:5000 |
| Gezondheidscontrole | http://localhost:5000/health |
| Foto-overzicht | http://localhost:5000/api/photos |

De fotolijst ondersteunt gecombineerde queryparameters, zoals
`/api/photos?search=vakantie&date=2026-12-23&sort=newest`.
Het downloadendpoint is `/api/photos/<filename>/download` en geeft de oorspronkelijke
bestandsnaam van de afbeelding terug.

Localhost is voor op 1 apparaat als je van een ander apparaat komt moet je dit aanpassen naar het ip van het correcte apperaat.

## 8. Applicatie openen vanaf een andere computer

Deze functionaliteit is voorzien vanaf v1.1.
Gebruik bij voorkeur v1.2 voor de verbeterde API-communicatie.

Controleer het IP-adres van de Linux-server:

```bash
hostname -I
```

Open de applicatie op een andere computer binnen hetzelfde netwerk:

```text
http://IP-ADRES:8080
```

De API is bereikbaar via:

```text
http://IP-ADRES:5000
```

Vervang IP-ADRES door het werkelijke IP-adres van de server.

### Docker-poorten

De frontend gebruikt:

```yaml
ports:
  - "8080:80"
```

De API gebruikt:

```yaml
ports:
  - "5000:5000"
```

Hierdoor zijn beide containers bereikbaar via het netwerk.

### Dynamische API-URL

De frontend bepaalt automatisch de hostnaam of het IP-adres
van de server.

```javascript
const API_URL = "http://" + window.location.hostname + ":5000/api/photos";
```

Hierdoor hoeft er geen vast IP-adres in JavaScript ingesteld
te worden.

### Netwerkvereisten

- Beide computers moeten elkaar via het netwerk kunnen bereiken.
- Poorten 8080 en 5000 moeten bereikbaar zijn.
- De firewall mag de vereiste verbindingen niet blokkeren.
- Bij een virtuele machine kan een Bridged Network Adapter
  nodig zijn.

## 9. Permanente foto-opslag

Foto's worden opgeslagen in het Docker-volume `photos`.

Dit volume wordt in de container gekoppeld aan:

```text
/app/uploads
```

Hierdoor blijven foto's behouden wanneer de containers
gestopt, verwijderd of opnieuw opgebouwd worden.

Beschikbare volumes bekijken:

```bash
sudo docker volume ls
```

### Permanente opslag testen

1. Upload enkele foto's.
2. Stop de containers.
3. Start de containers opnieuw.
4. Controleer of de foto's nog aanwezig zijn.

```bash
sudo docker compose down
sudo docker compose up -d
```

## 10. Handige Docker-commando's

| Commando | Functie |
|---|---|
| `sudo docker compose up --build -d` | Bouwen en starten |
| `sudo docker compose up -d` | Starten |
| `sudo docker compose down` | Stoppen en verwijderen |
| `sudo docker compose stop` | Tijdelijk stoppen |
| `sudo docker compose restart` | Herstarten |
| `sudo docker compose ps` | Projectcontainers bekijken |
| `sudo docker ps` | Alle actieve containers bekijken |
| `sudo docker ps -a` | Alle containers bekijken |
| `sudo docker compose logs -f` | Live logboeken bekijken |
| `sudo docker compose logs api` | API-logs bekijken |
| `sudo docker compose logs frontend` | Frontend-logs bekijken |
| `sudo docker volume ls` | Volumes bekijken |
| `sudo docker images` | Docker-images bekijken |

## 11. Nieuwe code testen

Wanneer je op een ontwikkelingsbranch werkt:

```bash
git pull
sudo docker compose up --build -d
```

Vernieuw daarna de browser met Ctrl + Shift + R.

Wanneer Docker nog oude code gebruikt:

```bash
sudo docker compose build --no-cache
sudo docker compose up -d --force-recreate
```

## 12. Wisselen tussen releases en branches

Beschikbare releases ophalen:

```bash
git fetch --tags
git tag
```

Overschakelen naar een specifieke release:

```bash
git switch --detach v1.2
```

Overschakelen naar de hoofdbranch:

```bash
git switch main
git pull
```

Beschikbare branches bekijken:

```bash
git branch -a
```

Bouw na het overschakelen de containers opnieuw:

```bash
sudo docker compose up --build -d
```

## 13. Problemen oplossen

### Website niet bereikbaar

Controleer of beide containers draaien:

```bash
sudo docker compose ps
```

Controleer het IP-adres:

```bash
hostname -I
```

### API niet bereikbaar

```bash
curl http://localhost:5000/health
```

### Foto's uploaden mislukt

Bekijk de API-logs:

```bash
sudo docker compose logs -f api
```

Controleer ook de browserconsole via F12.

### JavaScript gebruikt oude code

```bash
sudo docker compose exec frontend head -n 10 /usr/share/nginx/html/script.js
```

Bouw indien nodig de frontend opnieuw.

### Netwerkverbinding testen vanaf Windows

Open PowerShell:

```powershell
Test-NetConnection IP-ADRES -Port 8080
Test-NetConnection IP-ADRES -Port 5000
```

## 14. Waarschuwingen

> [!WARNING]
> Gebruik `docker compose down -v` niet wanneer je de foto's
> wilt behouden. Dit verwijdert ook het opslagvolume.

> [!IMPORTANT]
> Gebruik de applicatie alleen op een vertrouwd lokaal netwerk.
> Zonder gebruikersauthenticatie kunnen andere gebruikers
> foto's uploaden, bekijken en verwijderen.

Een GitHub Release bevat een versie van de broncode,
maar geen back-up van de opgeslagen foto's.
