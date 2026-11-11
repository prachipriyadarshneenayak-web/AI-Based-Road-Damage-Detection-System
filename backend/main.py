from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import shutil
import uuid

app = FastAPI(
    title="AI Road Damage Detection API",
    description="Backend API for AI-Based Road Damage Detection System",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "success": True,
        "message": "AI Road Damage Detection Backend is running 🚧🤖"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Backend is working properly"
    }


@app.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    allowed_types = ["image/jpeg", "image/png", "image/webp"]
    max_size = 10 * 1024 * 1024  # 10 MB

    # Check file type
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, PNG, and WEBP images are allowed."
        )

    # Read image and check size
    contents = await file.read()

    if len(contents) == 0:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    if len(contents) > max_size:
        raise HTTPException(
            status_code=413,
            detail="Image size must not exceed 10 MB."
        )

    # Verify actual image format
    import io
    from PIL import Image, UnidentifiedImageError

    try:
        image = Image.open(io.BytesIO(contents))
        image.verify()
    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or corrupted image file."
        )

    # Save using a unique filename
    os.makedirs("uploads", exist_ok=True)
    extension = os.path.splitext(file.filename or "")[1].lower()

    if extension not in [".jpg", ".jpeg", ".png", ".webp"]:
        extension = "." + image.format.lower()

    filename = f"{uuid.uuid4().hex}{extension}"
    file_path = os.path.join("uploads", filename)

    with open(file_path, "wb") as buffer:
        buffer.write(contents)

    return {
        "success": True,
        "message": "Image uploaded and validated successfully.",
        "filename": filename,
        "size_bytes": len(contents)
    }