# Deployment Readiness

This document outlines the target production stack for CRYPTIC and the current deployment blockers to resolve before going live.

## Target Stack

### 1. Frontend — Vercel
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL`: Deployed Render backend URL (e.g., `https://<your-backend>.onrender.com/api`)

### 2. Backend — Render
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start` (`node index.js`)
- **Health Check Path:** `/api/health`
- **Environment Variables:**
  - `MONGODB_URI`: MongoDB Atlas connection string
  - `JWT_SECRET`: Strong random secret for JWT signing
  - `CLIENT_URL`: Deployed Vercel frontend URL (used by `cors` in `backend/index.js`)

### 3. Database — MongoDB Atlas
- `backend/index.js` connects via `mongoose.connect(MONGODB_URI)`, which supports standard MongoDB Atlas `mongodb+srv://` URIs.
- Configure Atlas Network Access to allow Render's outbound IPs (or `0.0.0.0/0` during initial setup).

### 4. Media — Cloudinary
- Intended for product and editorial media uploads.
- When integrated, add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` to `backend/.env.example` and Render environment variables.

## Current Deployment Blockers

1. **Vercel SPA Routing:** `frontend/` does not yet have a `vercel.json` rewrite rule (`/(.*) -> /index.html`). Without it, refreshing non-root routes (e.g., `/shop`, `/admin`) on Vercel will return 404.
2. **Backend API Endpoints:** `backend/index.js` currently only exposes `GET /api/health`. Auth, product, category, and order routes are not yet implemented.
3. **Frontend-Backend Integration:** The frontend currently uses simulated auth/demo accounts rather than live API calls to `VITE_API_URL`.
4. **Cloudinary Integration:** No Cloudinary SDK or upload pipeline is implemented yet.
5. **Backend Tests:** `backend/package.json` still has the placeholder `test` script (`exit 1`).
