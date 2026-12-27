# AWSCC beheert S3 via AWS Cloud Control API.
terraform {
  required_providers {
    awscc = {
      source  = "hashicorp/awscc"
      version = "~> 1.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

provider "aws" {
  region=var.aws_region
}

data "aws_caller_identity" "current" {}

data "aws_availability_zones" "available" {
  state = "available"
}

data "aws_ami" "amazon_linux" {
  most_recent = true
  owners      = ["amazon"]

  filter {
    name   = "name"
    values = ["al2023-ami-*-x86_64"]
  }

  filter {
    name   = "architecture"
    values = ["x86_64"]
  }
}

resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name = "devops-groep-vpc"
  }
}

resource "aws_subnet" "public" {
  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = data.aws_availability_zones.available.names[0]
  map_public_ip_on_launch = true

  tags = {
    Name = "devops-groep-public-subnet"
  }
}

resource "aws_internet_gateway" "main" {
  vpc_id = aws_vpc.main.id

  tags = {
    Name = "devops-groep-igw"
  }
}

resource "aws_route_table" "public" {
  vpc_id = aws_vpc.main.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.main.id
  }

  tags = {
    Name = "devops-groep-public-rt"
  }
}

resource "aws_route_table_association" "public" {
  subnet_id      = aws_subnet.public.id
  route_table_id = aws_route_table.public.id
}

resource "aws_security_group" "ec2" {
  name        = "devops-groep-ec2"
  description = "Toegang tot de webapp op poort 8080"
  vpc_id      = aws_vpc.main.id

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "HTTP voor de webapp"
    from_port   = 8080
    to_port     = 8080
    protocol    = "tcp"
    # Publiek IP van de persoon die de live demo wilt doen, pas dit aan voor de demo of voor het testen
    cidr_blocks = ["84.192.218.183/32"]
  }

  tags = {
    Name = "devops-groep-ec2-sg"
  }
}

resource "aws_instance" "app" {
  ami                         = data.aws_ami.amazon_linux.id
  instance_type               = "t3.micro"
  subnet_id                   = aws_subnet.public.id
  vpc_security_group_ids      = [aws_security_group.ec2.id]
  associate_public_ip_address = true
  iam_instance_profile        = "LabInstanceProfile"

  root_block_device {
    encrypted = true
  }

  metadata_options {
    http_tokens = "required"
  }

  tags = {
    Name = "devops-groep-app"
  }
}

# De suffix blijft gelijk zolang deze Terraform-state bestaat.
resource "random_id" "bucket_suffix" {
  byte_length = 4
}

locals {
  photo_bucket_name = "devops-groep-fotos-${data.aws_caller_identity.current.account_id}-${random_id.bucket_suffix.hex}"
}

# S3: AWSCC vermijdt de geblokkeerde GetBucketObjectLockConfiguration-read
# van de standaard AWS-provider in deze VocLabs-omgeving.
resource "awscc_s3_bucket" "photos" {
  bucket_name = local.photo_bucket_name

  public_access_block_configuration = {
    block_public_acls       = true
    block_public_policy     = true
    ignore_public_acls      = true
    restrict_public_buckets = true
  }

  bucket_encryption = {
    server_side_encryption_configuration = [{
      server_side_encryption_by_default = {
        sse_algorithm = "AES256"
      }
    }]
  }

  tags = [{
    key   = "Name"
    value = "devops-groep-fotos"
  }]
}

output "photo_bucket_name" {
  value = awscc_s3_bucket.photos.bucket_name
}

output "ec2_public_ip" {
  value = aws_instance.app.public_ip
}
