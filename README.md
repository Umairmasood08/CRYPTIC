# CRYPTIC

A university-level MERN stack jewellery e-commerce project.

## Directory Structure

```text
CRYPTIC/
├── frontend/            # React + Vite + Tailwind CSS v4 + GSAP + Lenis
├── backend/             # Node.js + Express + Mongoose
├── docker-compose.yml   # MongoDB 7 container
├── AGENTS.md            # Repository & AI agent rules
├── CONTRIBUTING.md      # Branching, PR, and coding workflow
└── README.md
```

## Shared Local Setup

### 1. Prerequisites
- Node.js (v20+ recommended) & npm
- Docker Desktop (for local MongoDB) or a MongoDB Atlas connection string

### 2. Environment Variables
Copy the example files and fill in local values:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

**Backend (`backend/.env`):**
- `PORT` — API port (default: `5000`)
- `MONGODB_URI` — MongoDB connection string (default: `mongodb://localhost:27017/cryptic`)
- `JWT_SECRET` — Secret key for signing JWT tokens
- `CLIENT_URL` — Allowed CORS origin for the frontend (default: `http://localhost:5173`)

**Frontend (`frontend/.env`):**
- `VITE_API_URL` — Backend API base URL (default: `http://localhost:5000/api`)

### 3. Install Dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 4. Startup Commands

- **Database:** `docker compose up -d` (MongoDB on port `27017`)
- **Backend (dev):** `cd backend && npm run dev` (API on port `5000`, health check at `GET /api/health`)
- **Frontend (dev):** `cd frontend && npm run dev` (Vite dev server on port `5173`)
- **Frontend (lint):** `cd frontend && npm run lint`
- **Frontend (build):** `cd frontend && npm run build`

## Team Responsibilities (3-Member Split)

1. **Member 1 — Storefront & UI/UX**: Editorial layout, animations (GSAP/Lenis), product/collection views, cart, wishlist, and checkout UI.
2. **Member 2 — Backend API & Database**: Express routes, Mongoose schemas (users, products, orders, categories), JWT authentication, and API validation.
3. **Member 3 — Admin, Media & Deployment**: Admin dashboard integration, Cloudinary media handling, CI/CD, and production deployment (Vercel + Render + MongoDB Atlas).

> See [CONTRIBUTING.md](CONTRIBUTING.md) for the branching and PR workflow, and [AGENTS.md](AGENTS.md) for repository rules.

## Demo Accounts (Simulated Frontend Auth)

- **Customer:** `customer@cryptic.demo` / `Customer123!`
- **Admin:** `admin@cryptic.demo` / `Admin123!`

## Implemented Frontend Routes

- **Storefront:** `/`, `/shop`, `/collections`, `/collections/:slug`, `/products/:slug`, `/cart`, `/wishlist`, `/checkout`, `/orders/:id/confirmation`
- **Auth:** `/login`, `/register`, `/forgot-password`
- **Customer Account:** `/account`, `/account/profile`, `/account/orders`, `/account/orders/:id`, `/account/addresses`
- **Admin Panel:** `/admin`, `/admin/products`, `/admin/categories`, `/admin/inventory`, `/admin/orders`, `/admin/customers`, `/admin/analytics/sales`, `/admin/analytics/products`, `/admin/coupons`, `/admin/settings`
