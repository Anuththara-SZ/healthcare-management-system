variable "public_subnet_ids" {
  type = list(string)
}
variable "security_group_id" {
  type = string
}
variable "instance_type" {
  type = string
}
variable "key_pair_name" {
  type = string
}
variable "tags" {
  type = map(string)
}
