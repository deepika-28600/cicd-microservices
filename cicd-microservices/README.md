# CI/CD Pipeline for Microservices

Two microservices (**user-service** in FastAPI, **order-service** in Express) with:
- Unit tests
- Dockerfiles & docker-compose
- Kubernetes manifests + Helm umbrella chart
- GitHub Actions CI/CD: build, test, push to GHCR, optional Helm deploy

## Quick Start
```bash
docker compose up --build
# Open: http://localhost:8000/users/health and http://localhost:3001/orders/health
```
