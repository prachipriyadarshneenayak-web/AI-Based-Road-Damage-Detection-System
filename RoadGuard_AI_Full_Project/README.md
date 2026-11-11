# RoadGuard AI: AI-Based Road Damage Detection System

A web application that detects road damage in a photograph. The React frontend sends the image to a
FastAPI backend, which runs a pre-trained YOLO detector on the CPU and returns the damage type
(D00 longitudinal crack, D10 transverse crack, D20 alligator crack, D40 pothole), the confidence and
the bounding boxes. Results are drawn on the image and kept in a searchable history in the browser.

```
frontend/   React 19 + Vite 8 + Tailwind CSS 4 (pages: Home, Dashboard, Detection, History, About)
backend/    FastAPI service, POST /upload and GET /health, YOLO26n road-damage weights (downloaded)
```

## Run it

Requirements: Python 3.11 and Node.js 20.19+ or 22.12+ (needed by Vite 8).

1. Backend: follow `backend/README.md` (create a venv, install requirements, `python download_weights.py`,
   `uvicorn main:app --host 127.0.0.1 --port 8000`).
2. Frontend: `cd frontend`, `npm install`, `npm run dev`, then open http://localhost:5173.

The header shows "System Online" when the backend answers on `/health` and "Backend Offline" when it does not.

No paid service, API key or GPU is needed.
