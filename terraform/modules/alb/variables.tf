variable "vpc_id" {
  type = string
}
variable "public_subnet_ids" {
  type = list(string)
}
variable "security_group_id" {
  type = string
}
variable "target_instance_ids" {
  type = list(string)
}
variable "tags" {
  type = map(string)
}
