import { useState } from "react";
import {
  analyzeImage,
  formatConfidence,
  saveHistoryRecord,
  toHistoryRecord,
  BACKEND_DOWN_MESSAGE,
  loadHistory,
} from "../api";
import DetectionOverlay from "../components/DetectionOverlay";

function Detection() {
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [detecting, setDetecting] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(loadHistory);

  // =================================
  // Upload Image
  // =================================
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
      setFileName(file.name);
      setSelectedFile(file);
      setResult(null);
    }
  };

  // =================================
  // Detect Road Damage
  // =================================
  const handleDetection = async () => {
    if (!selectedFile) {
      alert("Please upload a road image first.");
      return;
    }

    setDetecting(true);
    setResult(null);

    try {
      // Send image to FastAPI backend (YOLO model runs there)
      const data = await analyzeImage(selectedFile);

      console.log("Backend Response:", data);

      // Real model result from the backend
      setResult({
        damage: data.damage,
        confidence: formatConfidence(data.confidence),
        detections: data.detections,
        numDetections: data.num_detections,
        counts: data.counts,
        inferenceMs: data.inference_ms,
        imageWidth: data.image_width,
        imageHeight: data.image_height,
      });

      // Save history record
      const updatedHistory = saveHistoryRecord(
        toHistoryRecord(data, fileName)
      );

      // Update Page
      setHistory(updatedHistory);

    } catch (error) {
      console.error("Upload Error:", error);

      alert(error.message || BACKEND_DOWN_MESSAGE);

    } finally {
      setDetecting(false);
    }
  };

  // =================================
  // Start New Detection
  // =================================
  const handleNewDetection = () => {
    setImage(null);
    setFileName("");
    setSelectedFile(null);
    setResult(null);
    setDetecting(false);
  };

  return (
    <div className="space-y-6 page-enter">

      {/* =================================
          Page Header
      ================================= */}
      <div>
        <div className="flex items-center gap-3">

          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
            🔍
          </div>

          <div>
            <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider">
              AI Analysis
            </p>

            <h1 className="text-3xl font-bold text-slate-800 mt-1">
              Road Damage Detection
            </h1>

            <p className="text-slate-500 mt-1">
              Upload a road image and analyze it using AI.
            </p>
          </div>

        </div>
      </div>

      {/* =================================
          Main Detection Area
      ================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* =================================
            Upload Section
        ================================= */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

          <div className="flex justify-between items-center mb-6">

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Upload Road Image
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Select an image for analysis.
              </p>
            </div>

            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-2 rounded-full font-semibold">
              AI Powered
            </span>

          </div>

          {/* Upload Box */}
          <label className="group border-2 border-dashed border-slate-300 rounded-2xl h-72 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">

            <div className="w-16 h-16 bg-blue-100 group-hover:bg-blue-200 rounded-2xl flex items-center justify-center text-4xl transition">
              📷
            </div>

            <p className="font-semibold text-slate-700 mt-4">
              Click to upload road image
            </p>

            <p className="text-sm text-slate-400 mt-2">
              Supported formats: JPG, JPEG, PNG
            </p>

            {fileName && (
              <p className="text-sm text-blue-600 font-medium mt-3 max-w-[90%] truncate">
                📄 {fileName}
              </p>
            )}

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />

          </label>

          {/* Analyze Button */}
          <button
            onClick={handleDetection}
            disabled={detecting}
            className="road-button w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white py-3 rounded-xl font-semibold"
          >
            {detecting
              ? "⏳ Analyzing Road..."
              : "🔍 Analyze Road Damage"}
          </button>

        </div>

        {/* =================================
            Image Preview
        ================================= */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

          <div className="mb-6">

            <h2 className="text-xl font-bold text-slate-800">
              Image Preview
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Uploaded road image will appear here.
            </p>

          </div>

          {image ? (

            <div className="road-image relative w-full h-72 rounded-2xl overflow-hidden">
              <img
                src={image}
                alt="Road Preview"
                className="w-full h-full object-cover"
              />
              <DetectionOverlay result={result} />
            </div>

          ) : (

            <div className="h-72 bg-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-400">

              <span className="text-5xl mb-3">
                🖼️
              </span>

              <p className="font-medium">
                No image selected
              </p>

              <p className="text-sm mt-1">
                Upload an image to see preview.
              </p>

            </div>

          )}

        </div>

      </div>

      {/* =================================
          Detection Result
      ================================= */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Detection Result
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              AI analysis results will appear here.
            </p>

          </div>

          {result && (
            <span className="text-xs bg-green-100 text-green-700 px-3 py-2 rounded-full font-semibold">
              ✓ Detection Complete
            </span>
          )}

        </div>

        {/* Loading */}
        {detecting ? (

          <div className="py-14 text-center bg-slate-50 rounded-xl">

            <div className="text-5xl mb-4 float-animation">
              🤖
            </div>

            <h3 className="text-lg font-semibold text-slate-700">
              AI is analyzing the road...
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              Please wait while the image is being processed.
            </p>

          </div>

        ) : result ? (

          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* Damage Type */}
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-5">

                <p className="text-xs text-orange-600 uppercase font-semibold">
                  Damage Type
                </p>

                <p className="text-2xl font-bold text-slate-800 mt-3">
                  {result.damage}
                </p>

              </div>

              {/* Confidence */}
              <div className="bg-green-50 border border-green-100 rounded-xl p-5">

                <p className="text-xs text-green-600 uppercase font-semibold">
                  Confidence
                </p>

                <p className="text-2xl font-bold text-slate-800 mt-3">
                  {result.confidence}
                </p>

              </div>

              {/* Status */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">

                <p className="text-xs text-blue-600 uppercase font-semibold">
                  Status
                </p>

                <p className="text-2xl font-bold text-slate-800 mt-3">
                  {result.numDetections > 0 ? "Detected" : "No Damage"}
                </p>

              </div>

            </div>

            {/* Detection Details */}
            <p className="text-sm text-slate-500 mt-4 text-center">
              {result.numDetections} detection{result.numDetections !== 1 ? "s" : ""}
              {result.numDetections > 0 &&
                " · " +
                  Object.entries(result.counts)
                    .filter(([, n]) => n > 0)
                    .map(([code, n]) => `${code}: ${n}`)
                    .join(", ")}
              {" · "}inference {Math.round(result.inferenceMs)} ms
            </p>

            {/* New Detection */}
            <div className="mt-6 text-center">

              <button
                onClick={handleNewDetection}
                className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold transition"
              >
                🔄 New Detection
              </button>

            </div>
          </>

        ) : (

          <div className="py-12 text-center bg-slate-50 rounded-xl">

            <div className="text-5xl mb-4">
              🎯
            </div>

            <h3 className="text-lg font-semibold text-slate-700">
              No detection available
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              Upload an image and click Analyze Road Damage.
            </p>

          </div>

        )}

      </div>

      {/* =================================
          Detection History
      ================================= */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

          <div>

            <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider">
              Recent Records
            </p>

            <h2 className="text-xl font-bold text-slate-800 mt-1">
              Detection History
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Your previous road damage detection results.
            </p>

          </div>

          <span className="bg-blue-100 text-blue-700 px-3 py-2 rounded-full text-xs font-semibold">
            {history.length} Record{history.length !== 1 ? "s" : ""}
          </span>

        </div>

        {/* No History */}
        {history.length === 0 ? (

          <div className="py-12 text-center bg-slate-50 rounded-xl">

            <div className="w-16 h-16 mx-auto bg-slate-100 rounded-2xl flex items-center justify-center text-3xl">
              📊
            </div>

            <h3 className="font-semibold text-slate-700 mt-4">
              No Detection History
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              Analyze a road image to create your first record.
            </p>

          </div>

        ) : (

          <div className="space-y-3">

            {history.slice(0, 5).map((item) => (

              <div
                key={item.id}
                className="road-card border border-slate-200 rounded-xl p-4"
              >

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                  {/* File Information */}
                  <div className="flex items-center gap-4 min-w-0">

                    <div className="w-11 h-11 bg-blue-100 rounded-lg flex items-center justify-center text-xl shrink-0">
                      📄
                    </div>

                    <div className="min-w-0">

                      <p className="font-semibold text-slate-800 truncate">
                        {item.fileName}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        {item.date}
                      </p>

                    </div>

                  </div>

                  {/* Result Information */}
                  <div className="flex flex-wrap items-center gap-2">

                    <span className="bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                      🕳️ {item.damage}
                    </span>

                    <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-bold">
                      🎯 {item.confidence}
                    </span>

                    <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                      {item.detections === 0 ? "No Damage" : "✓ Detected"}
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Detection;