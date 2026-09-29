resource "aws_db_subnet_group" "this" {
  name       = "hms-db-subnet-group"
  subnet_ids = var.private_subnet_ids
  tags       = var.tags
}

resource "aws_db_instance" "this" {
  identifier             = "hms-mysql"
  engine                 = "mysql"
  engine_version         = "8.0"
  instance_class         = var.instance_class
  allocated_storage      = 20
  storage_encrypted      = true
  db_name                = var.db_name
  username               = var.db_username
  password               = var.db_password
  db_subnet_group_name   = aws_db_subnet_group.this.name
  vpc_security_group_ids = [var.security_group_id]
  publicly_accessible    = false
  multi_az               = false
  backup_retention_period = 7
  skip_final_snapshot    = false
  final_snapshot_identifier = "hms-mysql-final-snapshot"
  deletion_protection    = true
  tags                   = var.tags
}
