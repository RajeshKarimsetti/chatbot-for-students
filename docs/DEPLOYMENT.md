# Deployment Guide

## Docker Compose Production Deployment

The project includes pre-configured Docker manifests for multi-container orchestration.

```bash
# Build and spin up containers in detached mode
docker-compose up -d --build
```

### Container Stack Architecture
1. **Frontend Container**: Node.js static build served via Nginx on port `80`
2. **Backend Container**: FastAPI Uvicorn service running on port `8000`
3. **Database Container**: MySQL 8.0 instance running on port `3306`

---

## Cloud Deployment Options

### Render / Vercel Deployment
- **Frontend**: Deploy Vite React build directly to Vercel or Render Static Site. Set Environment Variable `VITE_API_URL=https://your-fastapi-backend.onrender.com/api/v1`.
- **Backend**: Deploy Python FastAPI directory to Render Web Service using `Dockerfile` or Uvicorn start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
