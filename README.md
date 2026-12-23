# Devops-groepswerk-2026-2027
In deze github repository wordt er gewerkt aan een cloud fotogallerij aan de hand van devops. 

We starten dit project met een [kanban bord](https://github.com/users/magiclowie-hub/projects/1/views/1) waarin meer informatie te vinden is. 

We werken voor dit project met drie studenten. Elk van ons werkt aan hun eigen stuk, nadat deze student klaar is met zijn deel, wordt het door de twee andere studenten nog even nagekeken. 

# De tools
De tools die gaan gebruikt worden zijn: 
- [Docker](./Docker)
- [Ansible](./Ansible)
- [Terraform](./Terraform)
- [API](./API)
- [Jenkins](./Jenkins)
- [Monitoring](./Monitoring)

We gaan met [AWS](./AWS) als cloud platform werken. 
We werken met een Linux-server.

## Functies van de galerij

De huidige galerij ondersteunt het uploaden van meerdere afbeeldingen, hoofdletterongevoelig
gedeeltelijk zoeken op bestandsnaam, filteren op uploaddatum, vier sorteervolgordes,
weergave in een responsieve lightbox, downloads in de oorspronkelijke kwaliteit en
individueel of gezamenlijk verwijderen met bevestiging. De bestaande opslag via een
Docker-volume blijft in gebruik.

## Lokaal testen

```bash
cd Docker
docker compose up --build -d
```

Open http://localhost:8080 voor de frontend en http://localhost:5000/health voor
de gezondheidscontrole van de API. Bekijk [API/README.md](./API/README.md) voor
meer informatie over de endpoints.

# Groepsleden:
[Lowie C.](https://github.com/magiclowie-hub) - [Liam](https://github.com/Zanetheboyflux) - [Bent](https://github.com/BentVdE)
