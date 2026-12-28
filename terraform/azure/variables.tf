variable "project" {
  type    = string
  default = "medicloud"
}

variable "location" {
  description = "Azure region. Student subscriptions only allow some regions; change this if Azure rejects it."
  type        = string
  default     = "koreacentral"
}

variable "vm_size" {
  description = "VM size. Standard_B2s_v2 has 8 GB RAM, enough for MySQL + backend + frontend."
  type        = string
  default     = "Standard_B2s_v2"
}

variable "admin_username" {
  type    = string
  default = "azureuser"
}
