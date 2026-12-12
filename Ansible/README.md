# Ansible

## Installeren
```
sudo apt update
sudo apt install ansible
```

## Testen installatie 
```
ansible --version 
```
## uitvoeren van site.yml 
```
ansible-playbook site.yml -K
```

### wat gebeurt er? 
- Linux updates
- Docker installatie
- Docker service starten
- Docker gebruiker configureren
- Docker Compose installatie
