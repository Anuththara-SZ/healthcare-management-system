variable "project" {
  type    = string
  default = "hms"
}

variable "location" {
  description = "Azure region. Student subscriptions are often limited to a few regions; Jenkins overrides this with the AZURE_LOCATION parameter in Jenkinsfile.cd."
  type        = string
  default     = "centralindia"
}

variable "vm_size" {
  description = "VM size. Standard_B2s has 4 GB RAM, enough for MySQL + backend + frontend."
  type        = string
  default     = "Standard_B2s"
}

variable "admin_username" {
  type    = string
  default = "azureuser"
}
