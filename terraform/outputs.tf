output "alb_dns_name" {
  description = "Public DNS name of the Application Load Balancer"
  value       = module.alb.dns_name
}
output "rds_endpoint" {
  description = "Connection endpoint of the RDS MySQL instance"
  value       = module.rds.endpoint
  sensitive   = true
}
output "ecr_backend_url" {
  value = module.ecr.backend_repository_url
}
output "ecr_frontend_url" {
  value = module.ecr.frontend_repository_url
}
output "compute_public_ips" {
  description = "Public IPs of Jenkins / Kubernetes servers, for the Ansible inventory"
  value       = module.compute.public_ips
}
