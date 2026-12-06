# DevOps Groepswerk 2026-2027

## Cloud Fotogalerij

Voor ons DevOps-project ontwikkelen we een cloudfotogalerij waarmee gebruikers foto's kunnen uploaden, bekijken, verwijderen en bewaren in de cloud.

Het doel van dit project is om verschillende DevOps-tools te combineren en het aanmaken, configureren, deployen en monitoren van onze applicatie te automatiseren.

## Projectstructuur

| Map | Beschrijving |
|---|---|
| `Frontend/` | Gebruikersinterface van de fotogalerij. |
| `API/` | Python-backend voor het verwerken van aanvragen. |
| `Docker/` | Containerisatie van de frontend en API. |
| `AWS/` | Cloudomgeving en clouddiensten. |
| `Terraform/` | Automatisch aanmaken van infrastructuur. |
| `Ansible/` | Automatisch configureren van servers. |
| `Jenkins/` | Automatiseren van CI/CD. |
| `Monitoring/` | Monitoren van de infrastructuur en applicatie. |

## Technologieën

- HTML, CSS en JavaScript
- Python en Flask
- Docker en Docker Compose
- Nginx
- AWS
- Terraform
- Ansible
- Jenkins
- Git en GitHub

## Lokaal testen

De frontend en API kunnen lokaal gestart worden met Docker Compose.

```bash
cd Docker
docker compose up --build -d
```

- Frontend: http://localhost:8080
- API: http://localhost:5000
- Health check: http://localhost:5000/health

## Projectstatus

Het project is momenteel in ontwikkeling. De eerste fase bestaat uit het lokaal werkend krijgen van de frontend en API met Docker. Daarna wordt de applicatie verder geïntegreerd met AWS en de overige DevOps-tools.
