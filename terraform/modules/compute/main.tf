data "aws_ami" "amazon_linux" {
  most_recent = true
  owners      = ["amazon"]
  filter {
    name   = "name"
    values = ["al2023-ami-*-x86_64"]
  }
}

# instance 0: Jenkins server. instances 1..n: Kubernetes nodes (self-managed cluster, configured later by Ansible).
resource "aws_instance" "servers" {
  count                  = 3
  ami                    = data.aws_ami.amazon_linux.id
  instance_type           = var.instance_type
  subnet_id              = var.public_subnet_ids[count.index % length(var.public_subnet_ids)]
  vpc_security_group_ids = [var.security_group_id]
  key_name               = var.key_pair_name
  tags = merge(var.tags, {
    Name = count.index == 0 ? "hms-jenkins" : "hms-k8s-node-${count.index}"
    Role = count.index == 0 ? "jenkins" : (count.index == 1 ? "k8s_master" : "k8s_worker")
  })
}
