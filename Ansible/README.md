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

## ssh sleutel rechten voor gebruiker ansible
```
total 20
drwx------ 2 ansible ansible 4096 Dec 16 13:33 .
drwxr-x--- 6 ansible ansible 4096 Dec 16 13:30 ..
-rw------- 1 ansible ansible    0 Dec 16 13:25 authorized_keys
-rw------- 1 ansible ansible  419 Dec 16 13:33 id_ed25519
-rw-r--r-- 1 ansible ansible  106 Dec 16 13:33 id_ed25519.pub
-rw-r--r-- 1 ansible ansible  142 Dec 16 13:27 known_hosts
```

## switchen naar gebruiker ansible 
```
sudo su - ansible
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
