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

## aanmaken nieuwe ansible gebruiker 
```
sudo adduser ansible
```

## nieuwe gebruiker sudo rechten geven 
```
sudo usermod -aG sudo ansible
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
