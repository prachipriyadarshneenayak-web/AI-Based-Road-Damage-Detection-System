"""Download the pre-trained road-damage weights (free, no account or API key needed).

Model: TamAko783/YOLO26n_RDD_Base on Hugging Face (licence AGPL-3.0).
Saves backend/weights/YOLO26n_RDD_Base.pt
"""
import shutil
from pathlib import Path

from huggingface_hub import hf_hub_download

REPO_ID = "TamAko783/YOLO26n_RDD_Base"
FILENAME = "YOLO26n_RDD_Base.pt"
REVISION = "043727c05db663bd85b5bc84673ddb06c097b8d9"  # commit checked for this project

target_dir = Path(__file__).resolve().parent / "weights"
target_dir.mkdir(exist_ok=True)
path = hf_hub_download(repo_id=REPO_ID, filename=FILENAME, revision=REVISION)
shutil.copy(path, target_dir / FILENAME)
print("Saved", target_dir / FILENAME, (target_dir / FILENAME).stat().st_size, "bytes")
