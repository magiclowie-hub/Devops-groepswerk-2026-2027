# Jenkins

## Overview

Jenkins is used as the central CI/CD automation platform for the cloud photo gallery project.

Jenkins runs on a local Linux machine and will automate infrastructure provisioning, server configuration, application builds, testing and deployment to AWS.

## Requirements

- Linux
- Docker Engine
- Docker Compose
- Git

## Installation

Navigate to the Jenkins directory:

```bash
cd Jenkins
```

Configure the Docker group ID:

```bash
export DOCKER_GID=$(stat -c '%g' /var/run/docker.sock)
```

Build and start Jenkins:

```bash
docker compose up -d --build
```

## Access Jenkins

Open Jenkins in a web browser:

```text
http://localhost:8080
```

To access Jenkins from another device on the local network, use the IP address of the Linux host.

Retrieve the initial administrator password:

```bash
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

## Pipelines

### Infrastructure pipeline

File: `Jenkins/Jenkinsfile.infrastructure`

Responsible for:

- Terraform initialization
- Terraform validation
- Infrastructure planning
- Manual approval
- Infrastructure provisioning
- Ansible server configuration (planned)

### Deployment pipeline

File: `Jenkins/Jenkinsfile.deploy`

Responsible for:

- Retrieving source code
- Validating Docker Compose
- Building Docker images
- Application testing (planned)
- AWS deployment (planned)

## Security

AWS credentials, SSH keys and other secrets must be stored securely using Jenkins Credentials.

Secrets must never be committed to GitHub.

Access to the Docker socket grants elevated privileges on the host. Jenkins must only execute trusted pipelines.

## Current status

Jenkins is being prepared for local development and testing. AWS deployment will be enabled after Terraform and Ansible integration is completed.