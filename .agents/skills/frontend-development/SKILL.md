---
name: frontend-development
description: React, Vite, JavaScript, and Tailwind CSS v4 conventions for the CRYPTIC frontend.
---

# Frontend Development

## Stack
- **React 19** + **Vite** (JavaScript only, no TypeScript).
- **Tailwind CSS v4** (`@tailwindcss/vite`) + custom CSS tokens in `frontend/src/styles/tokens.css`.
- **React Router DOM** for client-side routing.
- **Axios** for API communication (`VITE_API_URL`).
- **Lucide React** for minimal 1.5px-stroke UI icons.

## Conventions
- Keep components small, focused, and in `.jsx` files.
- Use `frontend/src/styles/tokens.css` for design tokens and `frontend/src/index.css` for global base styles.
- Verify production builds with `npm run build` after changes.
- Do not add unnecessary dependencies.
