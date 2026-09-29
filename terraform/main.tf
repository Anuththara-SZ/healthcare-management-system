locals {
  tags = {
    Project     = var.project_name
    Environment = var.environment
  }
}

module "vpc" {
  source          = "./modules/vpc"
  vpc_cidr        = var.vpc_cidr
  azs             = var.azs
  public_subnets  = var.public_subnets
  private_subnets = var.private_subnets
  tags            = local.tags
}

module "security_groups" {
  source = "./modules/security-groups"
  vpc_id = module.vpc.vpc_id
  tags   = local.tags
}

module "ecr" {
  source = "./modules/ecr"
  tags   = local.tags
}

module "rds" {
  source             = "./modules/rds"
  private_subnet_ids = module.vpc.private_subnet_ids
  security_group_id  = module.security_groups.rds_sg_id
  db_name            = var.db_name
  db_username        = var.db_username
  db_password        = var.db_password
  instance_class     = var.db_instance_class
  tags               = local.tags
}

module "compute" {
  source            = "./modules/compute"
  public_subnet_ids = module.vpc.public_subnet_ids
  security_group_id = module.security_groups.app_sg_id
  instance_type     = var.instance_type
  key_pair_name     = var.key_pair_name
  tags              = local.tags
}

module "alb" {
  source            = "./modules/alb"
  vpc_id            = module.vpc.vpc_id
  public_subnet_ids = module.vpc.public_subnet_ids
  security_group_id = module.security_groups.alb_sg_id
  target_instance_ids = module.compute.instance_ids
  tags              = local.tags
}
