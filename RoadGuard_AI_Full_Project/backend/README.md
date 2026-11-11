# RoadGuard AI backend (FastAPI + YOLO, CPU only)

This service receives a road image from the React frontend, runs a pre-trained
YOLO road-damage detector on the CPU and returns the detections as JSON.
Everything is free and runs locally: no paid API, no API key, no GPU.

## Model

| Item | Value |
|---|---|
| Model | YOLO26n_RDD_Base (YOLO26 nano, about 2.4 M parameters) |
| Source | https://huggingface.co/TamAko783/YOLO26n_RDD_Base (file `YOLO26n_RDD_Base.pt`, 5,400,069 bytes) |
| Licence | AGPL-3.0 (as stated on the model card) |
| Classes | 0 = D00 Longitudinal Crack, 1 = D10 Transverse Crack, 2 = D20 Alligator Crack, 3 = D40 Pothole |
| Training data (per model card) | Unified Road Defect Dataset (RDD2022 + UAV-PDD2023 + RoadDamageVision) |

The weights are not stored in this repository. Download them once with the script below.

## Setup (Windows, PowerShell)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install torch==2.15.0 torchvision==0.29.2 --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
python download_weights.py          # saves weights\YOLO26n_RDD_Base.pt
uvicorn main:app --host 127.0.0.1 --port 8000
```

Tested with Python 3.11. On Linux or macOS activate the venv with `source .venv/bin/activate`.

Then start the frontend in a second terminal, from the project folder (not from `backend`):

```powershell
cd frontend
npm install
npm run dev                         # opens http://localhost:5173
```

## API

### GET /health

```json
{"status": "ok", "model": "YOLO26n_RDD_Base.pt",
 "classes": {"D00": "Longitudinal Crack", "D10": "Transverse Crack", "D20": "Alligator Crack", "D40": "Pothole"},
 "confidence_threshold": 0.25, "image_size": 640, "device": "cpu"}
```

### POST /upload

Multipart form with one field, `file` (JPG, JPEG, PNG, WEBP or BMP, at most 15 MB).
The file is saved in `uploads/` with a time stamp prefix, then analysed.

Response:

```json
{
  "filename": "road.jpg",
  "saved_as": "20261111-153000-123456_road.jpg",
  "image_width": 1280, "image_height": 960,
  "num_detections": 2,
  "detections": [
    {"class_code": "D40", "class_name": "Pothole", "confidence": 0.6926, "box": [x1, y1, x2, y2]}
  ],
  "damage": "Pothole", "damage_code": "D40", "confidence": 0.6926,
  "counts": {"D00": 0, "D10": 0, "D20": 0, "D40": 2},
  "inference_ms": 53.0,
  "speed_ms": {"preprocess": 2.1, "inference": 40.3, "postprocess": 0.4},
  "model": "YOLO26n_RDD_Base.pt"
}
```

`box` is in pixels of the original image (top-left x, top-left y, bottom-right x, bottom-right y).
`damage` and `confidence` belong to the detection with the highest confidence. When nothing is found,
`damage` is `"No Damage Detected"` and `confidence` is `null`.

Errors: 415 for an unsupported file type, 413 for a file over 15 MB, 400 for a file that is not a readable image,
503 if the model is not loaded.

## Settings (environment variables)

| Variable | Default | Meaning |
|---|---|---|
| `ROADGUARD_WEIGHTS` | `weights/YOLO26n_RDD_Base.pt` | path to the weights file |
| `ROADGUARD_CONF` | `0.25` | minimum confidence of a detection |
| `ROADGUARD_IOU` | `0.7` | IoU threshold used by the detector |
| `ROADGUARD_IMGSZ` | `640` | inference image size |

CORS allows the Vite dev server (`http://localhost:5173`) and `vite preview` (`http://localhost:4173`).
If the frontend runs elsewhere, add its address in `main.py`, and set `VITE_API_URL` for the frontend
if the backend is not at `http://127.0.0.1:8000`.

## Licence note

The detector weights are published under AGPL-3.0 (Ultralytics YOLO). If this service is offered to other
people over a network, the AGPL requires the source code of the service to be made available to them.
