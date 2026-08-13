# Debato

A small debate application combining a Python backend and a Next.js TypeScript frontend. This README describes the repository layout, setup, development, and contribution steps so you can run and extend the project quickly.

## Project overview

- Purpose: Provide an interactive debate experience using configurable personas and speech/voice utilities.
- Tech stack:
  - Backend: Python (simple microservice scripts in `backend/`).
  - Frontend: Next.js (TypeScript) in `frontend/`.

## Repository structure

- `backend/`
  - `main.py` — Backend entrypoint (runs the backend service).
  - `chain.py` — Orchestration / chain logic for debate flow.
  - `personas.py` — Persona definitions and utilities used by backend.
  - `require.txt` — Python dependency list (install with pip).

- `frontend/`
  - `app/` — Next.js app routes and pages (Root, Landing, debate pages).
  - `components/` — React UI components like `AvatarDisplay.tsx`.
  - `lib/` — Shared utilities such as `personas.ts`, `useCamera.ts`, `useVoice.ts`.
  - `public/personas/` — Persona assets.
  - `package.json` — Frontend package and scripts.
  - `README.md`, `AGENTS.md`, `CLAUDE.md` — Project notes and agent guides (if present).

## Prerequisites

- Node.js 18+ and npm, or pnpm/yarn (for the frontend).
- Python 3.8+ and pip (for the backend).
- Optional: A modern browser for testing the frontend.

## Setup

1. Clone the repo (if not already on your machine):

```bash
git clone <repo-url>
cd debato
```

2. Backend: create a virtual environment and install Python deps

```bash
cd backend
python -m venv .venv
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
# Install dependencies (file is named require.txt in this repo)
pip install -r require.txt
```

Notes: If `require.txt` is a different name, or if the project uses `requirements.txt`, adjust the command accordingly.

3. Frontend: install Node dependencies

```bash
cd ../frontend
npm install
# or: pnpm install
# or: yarn
```

## Running the app (development)

Backend (in a terminal with the venv active):

```bash
cd backend
python main.py
```

- Expect the backend to expose a local API used by the frontend (check `main.py` for host/port and endpoints).

Frontend (new terminal):

```bash
cd frontend
npm run dev
# Typically starts Next.js on http://localhost:3000
```

Open your browser at `http://localhost:3000` and navigate to the Landing and debate pages.

## Environment variables

- If the backend or frontend uses environment variables, add a `.env` file in the appropriate folder (`backend/` or `frontend/`).
- Example (frontend/.env.local):

```
NEXT_PUBLIC_API_BASE=http://localhost:8000
```

- Example (backend/.env):

```
PORT=8000
```

Adjust names/values to match what's referenced in `main.py` and frontend API calls.

## Key implementation notes

- Personas: Persona definitions are present both in `backend/personas.py` and `frontend/lib/personas.ts` — keep them synced when changing persona content.
- Speech & camera utilities: The frontend `lib` contains `useVoice.ts`, `useCamera.ts`, and `speechErrors.js` which handle browser media and speech features.
- Components: `components/AvatarDisplay.tsx` is a reusable UI piece for showing persona avatars.

## Troubleshooting

- Backend fails to start: ensure the virtual environment is activated and dependencies installed.
- Frontend compilation errors: run `npm install` again, remove `node_modules`, and retry. Check `tsconfig.json` for TypeScript settings.
- API connectivity issues: verify `NEXT_PUBLIC_API_BASE` or the URL used by the frontend matches the backend host/port.

## Tests

- This project does not include automated tests by default. To add tests:
  - Frontend: add Jest/React Testing Library and relevant scripts in `frontend/package.json`.
  - Backend: add pytest and tests under `backend/tests/`.

## Adding features

- To add new personas: update `backend/personas.py` and `frontend/lib/personas.ts`, add assets to `public/personas/`, and update any UI components that enumerate personas.
- To add API routes: extend `backend/main.py` or the framework used (check the file for the server implementation), and update frontend API calls.

## Contributing

- Create a topic branch: `git checkout -b feat/my-feature`.
- Make small, focused commits.
- Open a pull request describing the change and any manual test steps.

## License

- Add a `LICENSE` file and populate with the appropriate license (MIT, Apache2, etc.).

## Contact

- For questions or help, leave an issue or contact the repository owner.

---

If you want, I can:
- Add example `.env` files with exact variable names after checking `main.py` and frontend API calls.
- Run the project locally (install deps and start servers) and document any runtime errors.

