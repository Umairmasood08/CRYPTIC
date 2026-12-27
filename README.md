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

## Tech Stack

- **Frontend:** React, Vite, React Router DOM, Axios, Tailwind CSS, Lucide React, GSAP, Lenis
- **Backend:** Node.js, Express, Mongoose, dotenv, cors, bcrypt, jsonwebtoken
- **Database:** MongoDB (via Docker Compose)

## Prerequisites

- Node.js (v18+) & npm
- Docker & Docker Compose
- Git

## Installation

1. **Start MongoDB:**
   ```bash
   docker compose up -d
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   cp .env.example .env
   npm install
   ```

3. **Frontend Setup:**
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   ```

## Startup Commands

- **Database:** `docker compose up -d` (MongoDB on port `27017`)
- **Backend (dev):** `cd backend && npm run dev` (API on port `5000`, health check at `GET /api/health`)
- **Frontend (dev):** `cd frontend && npm run dev` (Vite dev server on port `5173`)
- **Frontend (build):** `cd frontend && npm run build`
