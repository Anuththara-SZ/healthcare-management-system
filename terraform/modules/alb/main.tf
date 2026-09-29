resource "aws_lb" "this" {
  name               = "hms-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [var.security_group_id]
  subnets            = var.public_subnet_ids
  tags               = var.tags
}

resource "aws_lb_target_group" "backend" {
  name     = "hms-backend-tg"
  port     = 5000
  protocol = "HTTP"
  vpc_id   = var.vpc_id
  health_check {
    path                = "/api/health"
    healthy_threshold   = 2
    unhealthy_threshold = 3
    interval            = 15
    timeout             = 5
  }
  tags = var.tags
}

resource "aws_lb_target_group_attachment" "backend" {
  count            = length(var.target_instance_ids)
  target_group_arn = aws_lb_target_group.backend.arn
  target_id        = var.target_instance_ids[count.index]
  port             = 5000
}

resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.this.arn
  port              = 80
  protocol          = "HTTP"
  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.backend.arn
  }
}
