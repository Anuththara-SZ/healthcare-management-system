# Architecture

```
┌────────────┐     HTTPS      ┌───────────────────┐
│   Browser  │ ─────────────▶ │ ALB (public)      │
│ (React SPA)│                └─────────┬─────────┘
└────────────┘                          │
                              ┌──────────┴──────────┐
                              │   Kubernetes (EKS /  │
                              │   self-managed)      │
                              │ ┌─────────┐┌────────┐│
                              │ │frontend ││backend ││
                              │ │(Nginx)  ││(Node)  ││
                              │ └─────────┘└───┬────┘│
                              └────────────────┼─────┘
                                               │ 3306 (private subnet only)
                                       ┌───────▼────────┐
                                       │  RDS MySQL 8   │
                                       └────────────────┘

CI/CD: GitHub → Jenkins (build, test, Docker build, Trivy scan, push to ECR, kubectl deploy)
IaC:   Terraform provisions VPC, subnets, security groups, EC2/EKS, RDS, ECR, ALB
Config: Ansible installs Docker, Jenkins, kubectl/k3s, Node Exporter on the servers Terraform created
Observability: prom-client (app metrics) + Node Exporter + kube-state-metrics → Prometheus → Grafana / Alertmanager
```

## Technology choices
| Layer | Choice | Why |
| --- | --- | --- |
| Frontend | React (Vite) + Tailwind CSS | Fast dev server, small bundle, utility-first styling |
| Backend | Node.js + Express | Lightweight, huge ecosystem, easy to containerize |
| Database | MySQL 8 | Relational data fits appointments/records/billing well; strong tooling |
| Auth | JWT + bcrypt | Stateless auth that scales horizontally behind a load balancer |
| Containers | Docker, multi-stage builds | Small, reproducible images |
| Orchestration | Kubernetes (EKS or self-managed via Ansible) | Self-healing, rolling updates, autoscaling |
| CI/CD | Jenkins | Widely used, flexible pipeline-as-code |
| IaC | Terraform | Declarative, repeatable AWS infrastructure |
| Config mgmt | Ansible | Agentless, idempotent server configuration |
| Monitoring | Prometheus + Grafana + Alertmanager | De facto standard for Kubernetes observability |

## Data flow (example: booking an appointment)
1. Patient submits the booking form in the React app.
2. Axios sends `POST /api/appointments` with the JWT in the Authorization header.
3. `auth.middleware` verifies the token; `role.middleware` checks the patient role.
4. `appointment.service` checks for a scheduling clash and inserts the row.
5. `audit.middleware` writes a row to `audit_logs` after the response is sent.
6. The doctor sees the new appointment on their next `GET /api/appointments` poll.
