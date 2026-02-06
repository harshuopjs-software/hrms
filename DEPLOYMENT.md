# Deployment Guide

This guide explains how to deploy the **HRMS Lite** backend to **Render** and the frontend to **Vercel**.

## 1. Prepare GitHub Repository
Ensure your code is pushed to a GitHub repository.
> **Note**: Make sure the `frontend/vercel.json` file is included in your repository. This file is critical for handling routing in the Single Page Application.

```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

## 2. Deploy Backend (Render)

1.  Create an account at [render.com](https://render.com/).
2.  Click **"New +"** -> **"Web Service"**.
3.  Connect your GitHub repository.
4.  Configure the service:
    *   **Name**: `hrms-backend` (or similar)
    *   **Root Directory**: `backend` (Important!)
    *   **Environment**: `Python 3`
    *   **Build Command**: `pip install -r requirements.txt`
    *   **Start Command**: `uvicorn main:app --host 0.0.0.0 --port 10000`
    *   **Plan**: Free
5.  Click **"Create Web Service"**.
6.  Wait for the deployment to finish. Copy the **onrender.com URL** (e.g., `https://hrms-backend.onrender.com`).

> **Warning**: On the free tier, Render spins down after inactivity. The first request might take 50+ seconds. Also, the SQLite database is **ephemeral** (it will reset when the server restarts). For production, use Render's PostgreSQL service.

## 3. Deploy Frontend (Vercel)

1.  Create an account at [vercel.com](https://vercel.com/).
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your GitHub repository.
4.  Configure the project:
    *   **Framework Preset**: Vite (Auto-detected).
    *   **Root Directory**: Click "Edit" and select `frontend`.
    *   **Environment Variables**:
        *   Key: `VITE_API_URL`
        *   Value: Your Render Backend URL (e.g., `https://hrms-backend.onrender.com`). **Do not add a trailing slash.**
5.  Click **"Deploy"**.

## 4. Final Steps
1.  Once Vercel finishes, visit your frontend URL.
2.  The app should connect to your Render backend.
3.  Since we allowed CORS for `*` in the backend, it will accept requests from your Vercel domain.
