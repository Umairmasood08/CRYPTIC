# Repository & AI Agent Rules (`AGENTS.md`)

This file defines the working agreements for human contributors and AI coding agents in the CRYPTIC repository.

## 1. Repository Boundaries
- **Frontend (`frontend/`)**: React 19, Vite, Tailwind CSS v4, GSAP, Lenis, React Router, Axios.
- **Backend (`backend/`)**: Node.js, Express 5, Mongoose, JWT, bcrypt, dotenv, cors.
- **Database (`docker-compose.yml`)**: Local MongoDB 7 container on port `27017`.

## 2. Branching & Pull Requests
- **Never push directly to `main`.**
- Create a short-lived feature or chore branch from `main` (e.g. `feat/<topic>`, `fix/<topic>`, `chore/<topic>`).
- All changes to `main` must go through a Pull Request with at least one teammate review.
- Keep PRs focused on a single task or feature; avoid mixing unrelated refactors.

## 3. Code & Architecture Rules
- **Preserve existing functionality**: Do not break existing routes, contexts, or UI flows when adding new features.
- **No secrets in git**: Never commit `.env`, `.env.local`, API keys, or database credentials. Only `.env.example` templates belong in version control.
- **Minimal dependencies**: Do not add new npm packages without a clear need and team alignment.
- **Scope discipline**: Only modify files relevant to your assigned task. Do not implement or overwrite another teammate's assigned feature without coordination.

## 4. Verification Before Commit
- **Frontend**: Run `npm run lint` and `npm run build` inside `frontend/` and confirm both succeed with 0 errors.
- **Backend**: Verify syntax/startup (`node -c index.js` or local server start when MongoDB is running) and do not claim unimplemented tests are passing.
- **Git**: Check `git status` and `git diff` before committing to ensure no unintended files or build artifacts (`dist/`, `node_modules/`, `.env`) are staged.
