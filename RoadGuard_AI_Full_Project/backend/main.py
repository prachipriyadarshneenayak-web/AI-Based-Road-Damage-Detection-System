"""RoadGuard AI backend: FastAPI service that runs a pre-trained YOLO road-damage detector on CPU.

Endpoints
  GET  /health   status of the service and the loaded model
  POST /upload   multipart form field "file" (road image) -> detections as JSON

Run:  uvicorn main:app --host 127.0.0.1 --port 8000
"""
import io
import os
import re
import time
from contextlib import asynccontextmanager
from datetime import datetime
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps, UnidentifiedImageError

BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "uploads"
WEIGHTS_PATH = Path(os.getenv("ROADGUARD_WEIGHTS", BASE_DIR / "weights" / "YOLO26n_RDD_Base.pt"))
CONF_THRESHOLD = float(os.getenv("ROADGUARD_CONF", "0.25"))
IOU_THRESHOLD = float(os.getenv("ROADGUARD_IOU", "0.7"))
IMG_SIZE = int(os.getenv("ROADGUARD_IMGSZ", "640"))
MAX_UPLOAD_BYTES = 15 * 1024 * 1024
ALLOWED_EXT = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}

# RDD2022 / CRDDC class codes and the names used by the frontend (Home, About, History filter).
CLASS_NAMES = {
    "D00": "Longitudinal Crack",
    "D10": "Transverse Crack",
    "D20": "Alligator Crack",
    "D40": "Pothole",
}
DEFAULT_ORDER = ["D00", "D10", "D20", "D40"]  # class index order published on the model card

state = {"model": None, "codes": {}}


def class_code(index: int, raw_name: str) -> str:
    """Map a model class to its RDD code, using the code inside the name when present."""
    m = re.search(r"D\d\d", str(raw_name))
    if m and m.group(0) in CLASS_NAMES:
        return m.group(0)
    return DEFAULT_ORDER[index] if index < len(DEFAULT_ORDER) else f"C{index}"


def load_model():
    from ultralytics import YOLO

    if not WEIGHTS_PATH.exists():
        raise RuntimeError(
            f"Model weights not found at {WEIGHTS_PATH}. Run: python download_weights.py"
        )
    model = YOLO(str(WEIGHTS_PATH))
    state["model"] = model
    state["codes"] = {i: class_code(i, n) for i, n in model.names.items()}
    # warm-up so the first real request is not slowed down by lazy initialisation
    model.predict(Image.new("RGB", (IMG_SIZE, IMG_SIZE)), imgsz=IMG_SIZE, device="cpu", verbose=False)


@asynccontextmanager
async def lifespan(app: FastAPI):
    UPLOAD_DIR.mkdir(exist_ok=True)
    load_model()
    yield


app = FastAPI(title="RoadGuard AI backend", version="1.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", "http://127.0.0.1:5173",  # Vite dev server
        "http://localhost:4173", "http://127.0.0.1:4173",  # vite preview
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    model = state["model"]
    return {
        "status": "ok" if model is not None else "model_not_loaded",
        "model": WEIGHTS_PATH.name,
        "classes": {state["codes"][i]: CLASS_NAMES.get(state["codes"][i], n) for i, n in model.names.items()}
        if model is not None else {},
        "confidence_threshold": CONF_THRESHOLD,
        "image_size": IMG_SIZE,
        "device": "cpu",
    }


def safe_name(name: str) -> str:
    stem = Path(name or "image").stem
    ext = Path(name or "").suffix.lower()
    stem = re.sub(r"[^A-Za-z0-9._ -]+", "_", stem).strip(" .") or "image"
    return f"{stem[:80]}{ext}"


@app.post("/upload")
def upload(file: UploadFile = File(...)):
    model = state["model"]
    if model is None:
        raise HTTPException(status_code=503, detail="Model is not loaded.")

    original = safe_name(file.filename)
    ext = Path(original).suffix.lower()
    if ext not in ALLOWED_EXT:
        raise HTTPException(status_code=415, detail="Please upload a JPG, JPEG, PNG, WEBP or BMP image.")

    data = file.file.read(MAX_UPLOAD_BYTES + 1)
    if len(data) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="Image is larger than 15 MB.")
    try:
        image = Image.open(io.BytesIO(data))
        image.load()
        # apply the EXIF orientation of phone photos so boxes match the image the browser shows
        image = ImageOps.exif_transpose(image).convert("RGB")
    except (UnidentifiedImageError, OSError):
        raise HTTPException(status_code=400, detail="The file could not be read as an image.")

    saved_as = f"{datetime.now():%Y%m%d-%H%M%S-%f}_{original}"
    (UPLOAD_DIR / saved_as).write_bytes(data)

    t0 = time.perf_counter()
    result = model.predict(image, imgsz=IMG_SIZE, conf=CONF_THRESHOLD, iou=IOU_THRESHOLD,
                           device="cpu", verbose=False)[0]
    inference_ms = (time.perf_counter() - t0) * 1000

    detections = []
    counts = {code: 0 for code in CLASS_NAMES}
    for box in result.boxes:
        idx = int(box.cls.item())
        code = state["codes"].get(idx, f"C{idx}")
        conf = float(box.conf.item())
        x1, y1, x2, y2 = (round(float(v), 1) for v in box.xyxy[0].tolist())
        detections.append({
            "class_code": code,
            "class_name": CLASS_NAMES.get(code, model.names[idx]),
            "confidence": round(conf, 4),
            "box": [x1, y1, x2, y2],
        })
        counts[code] = counts.get(code, 0) + 1
    detections.sort(key=lambda d: d["confidence"], reverse=True)
    top = detections[0] if detections else None

    return {
        "filename": original,
        "saved_as": saved_as,
        "image_width": image.width,
        "image_height": image.height,
        "num_detections": len(detections),
        "detections": detections,
        "damage": top["class_name"] if top else "No Damage Detected",
        "damage_code": top["class_code"] if top else None,
        "confidence": top["confidence"] if top else None,
        "counts": counts,
        "inference_ms": round(inference_ms, 1),
        "speed_ms": {k: round(v, 1) for k, v in result.speed.items()},
        "model": WEIGHTS_PATH.name,
    }
