// =================================
// Backend API helpers (FastAPI + YOLO)
// =================================

export const API_BASE =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const BACKEND_DOWN_MESSAGE =
  "Cannot connect to the detection server. Please start the backend (see backend/README.md) and try again.";

// Send one image to POST /upload and return the JSON result
export async function analyzeImage(file) {
  const formData = new FormData();
  formData.append("file", file);

  let response;

  try {
    response = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error(BACKEND_DOWN_MESSAGE);
  }

  if (!response.ok) {
    let detail = `Upload failed (HTTP ${response.status}).`;

    try {
      const body = await response.json();
      if (body.detail) detail = body.detail;
    } catch {
      // keep the default message
    }

    throw new Error(detail);
  }

  return response.json();
}

// "0.8734" -> "87%", null -> "--"
export function formatConfidence(value) {
  return typeof value === "number"
    ? `${Math.round(value * 100)}%`
    : "--";
}

// Build the history record stored in localStorage
export function toHistoryRecord(data, fallbackName) {
  return {
    id: Date.now(),
    damage: data.damage,
    confidence: formatConfidence(data.confidence),
    detections: data.num_detections,
    counts: data.counts,
    inferenceMs: data.inference_ms,
    fileName: data.filename || fallbackName || "Road Image",
    date: new Date().toLocaleString(),
  };
}

// Save a record at the front of the history and return the new list
export function saveHistoryRecord(record) {
  const existingHistory = JSON.parse(
    localStorage.getItem("detectionHistory") || "[]"
  );

  const updatedHistory = [record, ...existingHistory];

  localStorage.setItem(
    "detectionHistory",
    JSON.stringify(updatedHistory)
  );

  return updatedHistory;
}

// Average of the numeric confidences only ("--" records are skipped)
export function averageConfidence(history) {
  const values = history
    .map((item) => parseFloat(item.confidence))
    .filter((value) => !Number.isNaN(value));

  return values.length > 0
    ? Math.round(values.reduce((a, b) => a + b, 0) / values.length)
    : null;
}

// Colours used for the boxes drawn on the preview
export const CLASS_COLORS = {
  D00: "#3b82f6",
  D10: "#a855f7",
  D20: "#ef4444",
  D40: "#f97316",
};

// Read the stored history (used as the initial state of the pages)
export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem("detectionHistory") || "[]");
  } catch {
    return [];
  }
}
