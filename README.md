# Machine Monitoring Dashboard

This is my submission for the Full Stack Developer (Fresher) machine test. It shows the status of machines on a factory floor and lets a supervisor acknowledge faults.

I used Node.js and Express for the backend, and React with Redux Toolkit for the frontend (set up with Vite).

## How to run

You need Node.js 22.12 or above. Run the backend and frontend in two separate terminals.

Backend (runs on port 5000):

```
cd Backend
npm install
npm start
```

Frontend:

```
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173 in the browser.

## API

- `GET /api/machines` - get all machines
- `GET /api/machines/:id` - get one machine (404 if it does not exist)
- `PATCH /api/machines/:id/status` - change the status, for example `{ "status": "idle" }`. Only `running`, `idle` and `fault` are accepted, otherwise it returns 400.

## What it does

- Shows all machines as cards with colors (green = running, yellow = idle, red = fault)
- Search by name and filter by status
- Click a card to see its details in a popup
- Acknowledge Fault button for faulty machines, which changes the status to idle
- Shows loading and error messages

There is no database. The data is kept in memory, so it resets when the backend is restarted.

## Use of AI

I used AI as a coding assistant for both the backend and the frontend. It helped me plan the project structure, understand concepts that were new to me (like Redux Toolkit and Vite), write and review code, and fix errors along the way.

## What I would improve with more time

- Add a database like MongoDB so changes are saved.
- Add login so only a supervisor can acknowledge faults.
- Keep a history of faults, showing when each one happened and was acknowledged.
- Ask for confirmation before acknowledging a fault, to avoid accidental clicks.
- Move the API URL and port into environment variables.

