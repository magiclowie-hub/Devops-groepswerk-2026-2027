#!/bin/bash

set -e

echo "Checking AWS connection..."

aws sts get-caller-identity

echo "AWS connection successful."