# CRYPTIC

A university-level MERN stack jewellery e-commerce project.

## Directory Structure

```text
CRYPTIC/
├── frontend/            # React + Vite + Tailwind CSS + GSAP + Lenis
├── backend/             # Node.js + Express + Mongoose
├── docker-compose.yml   # MongoDB 7 container
└── README.md
```

## Startup Commands

- **Database:** `docker compose up -d` (MongoDB on port `27017`)
- **Backend (dev):** `cd backend && npm run dev` (API on port `5000`, health check at `GET /api/health`)
- **Frontend (dev):** `cd frontend && npm run dev` (Vite dev server on port `5173`)
- **Frontend (build):** `cd frontend && npm run build`

## Demo Accounts (Simulated Frontend Auth)

- **Customer:** `customer@cryptic.demo` / `Customer123!`
- **Admin:** `admin@cryptic.demo` / `Admin123!`

## Implemented Frontend Routes

- **Storefront:** `/`, `/shop`, `/collections`, `/collections/:slug`, `/products/:slug`, `/cart`, `/wishlist`, `/checkout`, `/orders/:id/confirmation`
- **Auth:** `/login`, `/register`, `/forgot-password`
- **Customer Account:** `/account`, `/account/profile`, `/account/orders`, `/account/orders/:id`, `/account/addresses`
- **Admin Panel:** `/admin`, `/admin/products`, `/admin/categories`, `/admin/inventory`, `/admin/orders`, `/admin/customers`, `/admin/analytics/sales`, `/admin/analytics/products`, `/admin/coupons`, `/admin/settings`
