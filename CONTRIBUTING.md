# Contributing to CRYPTIC

Thank you for contributing to CRYPTIC. This guide covers our team's workflow, coding standards, and review process.

## Team Workflow

1. **Sync with `main`**
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Create a feature branch**
   Use a descriptive prefix:
   - `feat/<short-description>` — new features
   - `fix/<short-description>` — bug fixes
   - `chore/<short-description>` — tooling, docs, or maintenance
   ```bash
   git checkout -b feat/product-api
   ```
3. **Make small, focused commits**
   Write clear commit messages (e.g. `feat: add product listing endpoint`).
4. **Verify locally before pushing**
   - Frontend:
     ```bash
     cd frontend
     npm run lint
     npm run build
     ```
   - Backend:
     ```bash
     cd backend
     node -c index.js
     ```
5. **Open a Pull Request**
   - Push your branch: `git push -u origin <branch-name>`
   - Open a PR targeting `main` and fill out the PR template.
   - Request a review from at least one teammate.
   - Address any feedback and ensure CI checks pass before merging.

## Environment Variables

- Never commit `.env` files.
- Copy `.env.example` to `.env` in both `backend/` and `frontend/` for local development.
- If you add a new environment variable, document it in the corresponding `.env.example` file.

## Code Style

- **Frontend**: Follow the existing React + Tailwind CSS v4 conventions and `oxlint` rules.
- **Backend**: Keep Express routes, Mongoose models, and middleware modular and clean.
- **Comments**: Explain *why* for non-obvious logic; avoid redundant comments.
