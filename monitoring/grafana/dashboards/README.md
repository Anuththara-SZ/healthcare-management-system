# Grafana dashboards

Export dashboard JSON here after building them in the Grafana UI, one file per dashboard:

- `application.json` — requests/sec, p95 latency, error rate, requests by endpoint, logins per minute
- `servers.json` — CPU, memory, disk, network (from Node Exporter)
- `kubernetes.json` — pod status, restarts, replicas, CPU/memory per pod (from kube-state-metrics)

Point Grafana's dashboard provisioning at this folder, or import each file manually from
**Dashboards → Import** in the Grafana UI.
