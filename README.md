# File Share - Microservices Starter Repo

A minimal starter repo for a cloud-based **File Sharing System** (microservices) using:
- React frontend (placeholder)
- Node.js microservices: `files`, `auth`, `metadata`
- Dockerfiles for each service
- Kubernetes manifests (simple)
- GitHub Actions workflow (build → push → deploy)
- Terraform skeleton for AWS resources
- Simple Lambda placeholder for S3 event handling

This starter is ready to be uploaded to GitHub. Edit environment variables, bucket names and AWS account IDs before deploying.

## Quick local steps (macOS)
1. Install Docker Desktop, Node, awscli, kubectl, eksctl (if needed).
2. Build images locally:
   ```bash
   docker build -t files services/files
   docker build -t auth services/auth
   docker build -t metadata services/metadata
   docker build -t frontend frontend
   ```
3. For quick local dev, use `docker-compose up` (docker-compose.yml provided).

## Files of interest
- `services/*` - Node microservices
- `frontend/` - React placeholder (static)
- `infra/k8s/` - k8s manifests (Deployment + Service)
- `.github/workflows/ci-cd.yml` - CI/CD pipeline skeleton
- `infra/terraform/` - Terraform skeleton for S3, ECR, DynamoDB

Customize and push to GitHub, then add your AWS secrets in GitHub Actions.
