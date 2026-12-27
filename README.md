# CRYPTIC

A university-level MERN stack jewellery e-commerce project.

## Tech Stack

- **Frontend:** React, Vite, React Router DOM, Axios, Tailwind CSS, Lucide React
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
   cd server
   cp .env.example .env
   npm install
   ```

3. **Frontend Setup:**
   ```bash
   cd client
   cp .env.example .env
   npm install
   ```

## Startup Commands

- **Database:** `docker compose up -d` (MongoDB on port `27017`)
- **Backend (dev):** `cd server && npm run dev` (API on port `5000`, health check at `GET /api/health`)
- **Frontend (dev):** `cd client && npm run dev` (Vite dev server on port `5173`)
- **Frontend (build):** `cd client && npm run build`
