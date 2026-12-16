# Monitoring

## Beschrijving

Deze map bevat de monitoringconfiguratie van onze cloudfotogalerij.
Met monitoring kunnen we het resourcegebruik en de prestaties
van onze Docker-containers opvolgen.

De monitoring wordt samen met de fotogalerij gestart via Docker Compose.

## Technologieën

| Tool | Functie |
|---|---|
| Grafana | Visualiseert monitoringgegevens in dashboards. |
| Prometheus | Verzamelt en bewaart monitoringgegevens. |
| cAdvisor | Meet het resourcegebruik van Docker-containers. |

## Bestanden

| Bestand | Functie |
|---|---|
| `compose.yaml` | Definieert de monitoringcontainers, poorten en volumes. |
| `prometheus.yml` | Bepaalt welke monitoringgegevens Prometheus ophaalt en hoe vaak. |
| `README.md` | Documentatie over de monitoringomgeving. |

## Werking

De monitoring werkt in verschillende stappen:

1. cAdvisor verzamelt gegevens van de Docker-containers.
2. Prometheus haalt iedere 15 seconden de metingen op.
3. Prometheus bewaart de verzamelde gegevens.
4. Grafana haalt de gegevens op bij Prometheus.
5. Grafana visualiseert deze gegevens in dashboards.

Hierdoor kunnen we zowel het huidige resourcegebruik als
historische monitoringgegevens bekijken.

## 1. Vereisten

- Linux
- Docker
- Docker Compose v2.20.0 of nieuwer
- Git
- Webbrowser

Docker kan automatisch geïnstalleerd en geactiveerd worden
via onze Ansible-configuratie.

## 2. Integratie met Docker

In `Docker/compose.yaml` wordt de monitoringconfiguratie
automatisch ingeladen:

```yaml
include:
  - ../Monitoring/compose.yaml
```

Hierdoor hoeven we de monitoring niet afzonderlijk te starten.

## 3. Monitoring starten

Voer vanuit de hoofdmap van de repository uit:

```bash
cd Docker
sudo docker compose up --build -d
```

Hiermee worden zowel de fotogalerij als de monitoring gestart.

## 4. Containers controleren

```bash
sudo docker compose ps
```

De volgende containers moeten actief zijn:

| Container | Functie |
|---|---|
| frontend | Gebruikersinterface |
| api | Python-backend |
| grafana | Monitoringdashboard |
| prometheus | Monitoringgegevens verzamelen |
| cadvisor | Docker-containers monitoren |

## 5. Grafana openen

Op de server zelf:

http://localhost:3000

Vanaf een ander apparaat binnen hetzelfde netwerk:

```text
http://IP-ADRES:3000
```

Het IP-adres van de server kan opgevraagd worden met:

```bash
hostname -I
```

### Standaard inloggegevens

Bij een nieuwe Grafana-installatie:

- Gebruikersnaam: `admin`
- Wachtwoord: `admin`

Verander het standaardwachtwoord onmiddellijk.

## 6. Grafana verbinden met Prometheus

Indien de databron nog niet automatisch geconfigureerd is:

1. Open Grafana.
2. Ga naar Connections.
3. Selecteer Data sources.
4. Klik op Add data source.
5. Selecteer Prometheus.
6. Vul onderstaande URL in:

```text
http://prometheus:9090
```

7. Klik op Save & test.

We gebruiken de Docker-servicenaam in plaats van een vast
IP-adres. Hierdoor blijft de configuratie bruikbaar op
verschillende servers.

## 7. Monitoringgegevens

Met de huidige monitoringconfiguratie kunnen we onder andere
de volgende gegevens verzamelen:

- CPU-gebruik van containers.
- RAM-gebruik van containers.
- Netwerkverkeer.
- Schijfgebruik.
- Containeractiviteit.
- Beschikbaarheid van monitoringtargets.

## 8. Monitoring testen

Open Explore in Grafana en selecteer Prometheus als databron.

### Beschikbaarheid van monitoringtargets

```promql
up
```

- `1`: Target kan succesvol uitgelezen worden.
- `0`: Target kan niet succesvol uitgelezen worden.

### CPU-gebruik

```promql
rate(container_cpu_usage_seconds_total[1m])
```

### RAM-gebruik

```promql
container_memory_usage_bytes
```

### Netwerkverkeer ontvangen

```promql
rate(container_network_receive_bytes_total[1m])
```

### Netwerkverkeer versturen

```promql
rate(container_network_transmit_bytes_total[1m])
```

## 9. Netwerk en poorten

| Service | Poort | Bereikbaarheid |
|---|---|---|
| Grafana | 3000 | Lokaal netwerk |
| Prometheus | 9090 | Intern Docker-netwerk |
| cAdvisor | 8080 | Intern Docker-netwerk |

Prometheus en cAdvisor hoeven niet rechtstreeks bereikbaar
te zijn vanaf andere apparaten.

Grafana communiceert met Prometheus via het interne
Docker-netwerk.

## 10. Permanente opslag

| Docker-volume | Functie |
|---|---|
| `grafana_data` | Bewaart dashboards, gebruikers en instellingen. |
| `prometheus_data` | Bewaart historische monitoringgegevens. |

Hierdoor blijven de instellingen en opgeslagen metingen
behouden wanneer de containers opnieuw aangemaakt worden.

## 11. Handige commando's

Voer deze commando's uit vanuit de map `Docker/`.

| Commando | Functie |
|---|---|
| `sudo docker compose up --build -d` | Alles bouwen en starten. |
| `sudo docker compose down` | Alles stoppen. |
| `sudo docker compose ps` | Containerstatus bekijken. |
| `sudo docker compose logs grafana` | Grafana-logs bekijken. |
| `sudo docker compose logs prometheus` | Prometheus-logs bekijken. |
| `sudo docker compose logs cadvisor` | cAdvisor-logs bekijken. |
| `sudo docker compose restart grafana` | Grafana herstarten. |
| `sudo docker volume ls` | Opslagvolumes bekijken. |

## 12. Beveiliging

- Verander het standaardwachtwoord van Grafana.
- Gebruik geen wachtwoorden rechtstreeks in GitHub.
- Houd Prometheus en cAdvisor op het interne Docker-netwerk.
- cAdvisor heeft uitgebreide rechten nodig om informatie
  over de Docker-host en containers te verzamelen.
- Gebruik deze configuratie voorlopig alleen op een
  vertrouwd lokaal netwerk.

> [!WARNING]
> Gebruik `docker compose down -v` niet wanneer je de foto's,
> dashboards en monitoringgegevens wilt behouden.
> Dit commando verwijdert ook de opslagvolumes.

## 13. Toekomstige uitbreidingen

- Automatische configuratie van Grafana via provisioning.
- Automatisch laden van monitoringdashboards.
- Monitoring van de beschikbaarheid van de fotogalerij.
- Monitoring van API-verzoeken en foutmeldingen.
- Waarschuwingen bij hoog CPU- of RAM-gebruik.
- Integratie met AWS.
- Integratie met Jenkins en automatische deployment.