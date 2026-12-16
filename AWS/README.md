
# AWS

## Overview

AWS (Amazon Web Services) will be used to host our cloud photo gallery.

The goal is to create an automated cloud environment using
Infrastructure as Code (IaC) and CI/CD.

## Infrastructure

The AWS infrastructure will be managed using Terraform.

The planned infrastructure includes:

- EC2: Hosting the application on a Linux server.
- VPC: Providing the cloud network.
- Security Groups: Managing incoming and outgoing traffic.
- IAM: Managing permissions and access to AWS resources.

The AWS region and final infrastructure configuration will
be determined during development.

## DevOps Integration

AWS will work together with the following tools:

| Tool | Purpose |
| --- | --- |
| Terraform | Provision AWS infrastructure |
| Ansible | Configure the Linux server and install Docker |
| Docker | Run the application and its services |
| Jenkins | Automate infrastructure and application deployment |
| Grafana | Monitor the application and infrastructure |
| GitHub | Version control and collaboration |

## Deployment Workflow

1. Changes are pushed to the GitHub repository.
2. Jenkins starts the deployment pipeline.
3. Terraform provisions the AWS infrastructure.
4. Ansible configures the Linux server.
5. Docker starts the application and its services.
6. Monitoring services monitor the environment.

## AWS Authentication

AWS authentication will be configured securely.

AWS credentials must never be stored directly in the
GitHub repository.

Credentials will be managed using Jenkins Credentials
or AWS IAM roles where applicable.

## Requirements

- AWS account
- AWS CLI
- Terraform
- Ansible
- Jenkins
- Appropriate AWS permissions

## Project Status

The AWS integration is currently under development.

This documentation will be updated once the Terraform
infrastructure and deployment pipeline are finalized.
