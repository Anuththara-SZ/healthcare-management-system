terraform {
  required_version = ">= 1.5.0"

  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.100"
    }
    tls = {
      source  = "hashicorp/tls"
      version = "~> 4.0"
    }
    time = {
      source  = "hashicorp/time"
      version = "~> 0.11"
    }
  }

  # State is kept on the Jenkins agent machine (mounted into the Terraform container at /state).
  # In a real project this would be a remote backend, e.g. an Azure Storage account.
  backend "local" {
    path = "/state/terraform.tfstate"
  }
}

# Credentials come from the ARM_CLIENT_ID / ARM_CLIENT_SECRET / ARM_TENANT_ID /
# ARM_SUBSCRIPTION_ID environment variables that Jenkins injects. Nothing is stored in code.
provider "azurerm" {
  features {}
}
