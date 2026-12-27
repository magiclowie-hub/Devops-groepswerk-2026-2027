# Terraform – AWS-infrastructuur

Deze map bevat de Terraform-configuratie voor onze cloudfotogalerij.

Terraform maakt momenteel het volgende aan:

- Een VPC met een publiek subnet en internetgateway.
- Een EC2-instance waarop de applicatie kan draaien.
- Een security group die toegang tot de webapp op poort 8080 beperkt tot het ingestelde publieke IP-adres.
- Een privé S3-bucket voor foto's, met publieke toegang geblokkeerd en standaardversleuteling.
- Een IAM-rol waarmee de EC2-app foto's in die bucket kan opsommen, lezen, uploaden en verwijderen.

SSH-toegang is niet ingesteld.

## Terraform installeren

```
wget -O - https://apt.releases.hashicorp.com/gpg | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(grep -oP '(?<=UBUNTU_CODENAME=).*' /etc/os-release || lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/hashicorp.list
sudo apt update && sudo apt install terraform
```
## Vereisten

- Terraform is geïnstalleerd.
- Een AWS-account met rechten om de beschreven infrastructuur aan te maken.
- AWS CLI is geïnstalleerd en ingesteld met AWS-credentials.
- Een publiek IPv4-adres voor de gebruiker die de webapp wil testen.

Zet AWS-sleutels of andere geheimen nooit in Terraform-bestanden of op GitHub.

## Voor je begint

Open `main.tf` en controleer de `cidr_blocks`-waarde in de security group:

```hcl
cidr_blocks = ["JULLIE.PUBLIEKE.IP/32"]
```

Vervang dit door het volledige publieke IPv4-adres van de testgebruiker, gevolgd door /32. Een lokaal adres zoals 192.168.x.x werkt hiervoor niet. Als het publieke IP-adres verandert, moet deze waarde worden bijgewerkt.

De container luistert op poort 80. Docker Compose publiceert die op hostpoort 8080, dus de webapp wordt normaal bereikbaar op:
```hcl
http://<EC2-public-ip>:8080
```

## Infrastructuur aanmaken
Voer deze opdrachten uit vanuit de map /Terraform:
```hcl
terraform init
terraform fmt
terraform validate
terraform plan
```

Controleer in de uitvoer van terraform plan welke resources Terraform wil aanmaken of wijzigen. Laat een teamgenoot het plan nakijken.

Als jullie akkoord zijn met het plan, maak je de infrastructuur aan met `terraform apply`.

Terraform vraagt om bevestiging. Controleer het voorgestelde plan opnieuw voordat je yes invoert. EC2 en andere AWS-resources kunnen kosten veroorzaken.

Na een geslaagde apply toont Terraform onder andere het publieke IP-adres van de EC2 en de naam van de S3-bucket.
