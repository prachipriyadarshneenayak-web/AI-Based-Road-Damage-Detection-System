import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  analyzeImage,
  averageConfidence as computeAverageConfidence,
  formatConfidence,
  saveHistoryRecord,
  toHistoryRecord,
  BACKEND_DOWN_MESSAGE,
  loadHistory,
} from "../api";
import DetectionOverlay from "../components/DetectionOverlay";

function Dashboard() {
  const [image, setImage] = useState(null);
  const [detecting, setDetecting] = useState(false);
  const [result, setResult] = useState(null);
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [history, setHistory] = useState(loadHistory);

  // Upload image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
      setFileName(file.name);
      setSelectedFile(file);
      setResult(null);
    }
  };

  // Detection through the backend (same API as the Detection page)
  const handleDetection = async () => {
    if (!selectedFile) {
      alert("Please upload a road image first.");
      return;
    }

    setDetecting(true);
    setResult(null);

    try {
      const data = await analyzeImage(selectedFile);

      setResult({
        damage: data.damage,
        confidence: formatConfidence(data.confidence),
        detections: data.detections,
        imageWidth: data.image_width,
        imageHeight: data.image_height,
      });

      const updatedHistory = saveHistoryRecord(
        toHistoryRecord(data, fileName || "Dashboard Road Image")
      );

      setHistory(updatedHistory);
    } catch (error) {
      console.error("Upload Error:", error);
      alert(error.message || BACKEND_DOWN_MESSAGE);
    } finally {
      setDetecting(false);
    }
  };

  // Statistics
  const imagesAnalyzed = history.length;

  const potholeCount = history.filter(
    (item) => item.damage === "Pothole"
  ).length;

  const crackCount = history.filter(
    (item) =>
      item.damage === "Crack" ||
      item.damage === "Longitudinal Crack" ||
      item.damage === "Transverse Crack" ||
      item.damage === "Alligator Crack"
  ).length;

  const averageConfidence = computeAverageConfidence(history);

  return (
    <div className="space-y-6 page-enter">

      {/* =================================
          Dashboard Header
      ================================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider">
            Overview
          </p>

          <h1 className="text-3xl font-bold text-slate-800 mt-1">
            Road Analysis Dashboard
          </h1>

          <p className="text-slate-500 mt-2">
            Monitor road damage detection activity and AI analysis results.
          </p>
        </div>

        <NavLink
          to="/detection"
          className="road-button inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
        >
          🔍 New Detection
        </NavLink>

      </div>


      {/* =================================
          Statistics Cards
      ================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* Images */}
        <div className="road-card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm text-slate-500">
                Images Analyzed
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {imagesAnalyzed}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Total road images processed
              </p>
            </div>

            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
              🖼️
            </div>

          </div>

        </div>


        {/* Potholes */}
        <div className="road-card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm text-slate-500">
                Potholes
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {potholeCount}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Potholes identified
              </p>
            </div>

            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">
              🕳️
            </div>

          </div>

        </div>


        {/* Cracks */}
        <div className="road-card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm text-slate-500">
                Road Cracks
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {crackCount}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Crack detections
              </p>
            </div>

            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-2xl">
              ⚠️
            </div>

          </div>

        </div>


        {/* Confidence */}
        <div className="road-card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm text-slate-500">
                Avg. Confidence
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {averageConfidence !== null
                  ? `${averageConfidence}%`
                  : "--"}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Average model confidence
              </p>
            </div>

            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-2xl">
              🎯
            </div>

          </div>

        </div>

      </div>


      {/* =================================
          Main Analysis Section
      ================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Upload */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Road Image Analysis
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Upload an image to start road damage detection.
              </p>
            </div>

            <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-2 rounded-full">
              AI Powered
            </span>

          </div>


          {/* Upload Area */}
          <label className="group border-2 border-dashed border-slate-300 rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">

            <div className="w-16 h-16 bg-blue-100 group-hover:bg-blue-200 rounded-2xl flex items-center justify-center text-3xl transition">
              📷
            </div>

            <p className="font-semibold text-slate-700 mt-4">
              Click to upload road image
            </p>

            <p className="text-sm text-slate-400 mt-2">
              JPG, JPEG or PNG
            </p>

            {fileName && (
              <p className="text-sm text-blue-600 font-medium mt-3 truncate max-w-[90%]">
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


          {/* Analyze */}
          <button
            onClick={handleDetection}
            disabled={detecting}
            className="road-button w-full mt-5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white py-3 rounded-xl font-semibold"
          >
            {detecting
              ? "⏳ Analyzing Road..."
              : "🔍 Detect Road Damage"}
          </button>

        </div>


        {/* Result */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Detection Result
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                AI analysis output will appear here.
              </p>
            </div>

            {result && (
              <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-2 rounded-full">
                ✓ Complete
              </span>
            )}

          </div>


          {/* Preview */}
          {image ? (

            <div className="road-image relative w-full h-60 rounded-2xl overflow-hidden">
              <img
                src={image}
                alt="Road Preview"
                className="w-full h-full object-cover"
              />
              <DetectionOverlay result={result} />
            </div>

          ) : (

            <div className="h-60 bg-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-400">

              <div className="text-5xl mb-3">
                🖼️
              </div>

              <p className="font-medium">
                No image selected
              </p>

              <p className="text-sm mt-1">
                Upload an image to preview it here.
              </p>

            </div>

          )}


          {/* Result */}
          <div className="grid grid-cols-2 gap-4 mt-5">

            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">

              <p className="text-xs text-orange-600 font-semibold uppercase">
                Damage Type
              </p>

              <p className="font-bold text-slate-800 text-lg mt-2">
                {result ? result.damage : "Not Detected"}
              </p>

            </div>


            <div className="bg-green-50 border border-green-100 rounded-xl p-4">

              <p className="text-xs text-green-600 font-semibold uppercase">
                Confidence
              </p>

              <p className="font-bold text-slate-800 text-lg mt-2">
                {result ? result.confidence : "--"}
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =================================
          Detection Insights
      ================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Damage Distribution */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl shadow-sm p-6">

          <div className="mb-6">

            <h2 className="text-xl font-bold text-slate-800">
              Damage Overview
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Detection distribution
            </p>

          </div>


          <div className="space-y-5">

            {/* Potholes */}
            <div>

              <div className="flex justify-between text-sm mb-2">

                <span className="font-medium text-slate-700">
                  🕳️ Potholes
                </span>

                <span className="font-semibold text-slate-600">
                  {potholeCount}
                </span>

              </div>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">

                <div
                  className="h-full bg-orange-500 rounded-full transition-all duration-500"
                  style={{
                    width:
                      imagesAnalyzed > 0
                        ? `${(potholeCount / imagesAnalyzed) * 100}%`
                        : "0%",
                  }}
                ></div>

              </div>

            </div>


            {/* Cracks */}
            <div>

              <div className="flex justify-between text-sm mb-2">

                <span className="font-medium text-slate-700">
                  ⚠️ Cracks
                </span>

                <span className="font-semibold text-slate-600">
                  {crackCount}
                </span>

              </div>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">

                <div
                  className="h-full bg-red-500 rounded-full transition-all duration-500"
                  style={{
                    width:
                      imagesAnalyzed > 0
                        ? `${(crackCount / imagesAnalyzed) * 100}%`
                        : "0%",
                  }}
                ></div>

              </div>

            </div>


            {/* Other */}
            <div>

              <div className="flex justify-between text-sm mb-2">

                <span className="font-medium text-slate-700">
                  📊 Other
                </span>

                <span className="font-semibold text-slate-600">
                  {Math.max(
                    0,
                    imagesAnalyzed - potholeCount - crackCount
                  )}
                </span>

              </div>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">

                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{
                    width:
                      imagesAnalyzed > 0
                        ? `${Math.max(
                            0,
                            ((imagesAnalyzed -
                              potholeCount -
                              crackCount) /
                              imagesAnalyzed) *
                              100
                          )}%`
                        : "0%",
                  }}
                ></div>

              </div>

            </div>

          </div>

        </div>


        {/* AI Information */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl shadow-sm p-6 text-white relative overflow-hidden">

          <div className="hero-glow -top-25 -right-25"></div>

          <div className="relative">

            <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider">
              AI Analysis System
            </p>

            <h2 className="text-2xl font-bold mt-2">
              Intelligent Road Damage Detection
            </h2>

            <p className="text-slate-400 mt-3 leading-7 max-w-2xl">
              RoadGuard AI is designed to analyze road images and
              identify visible surface damage using computer vision
              and deep learning.
            </p>


            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">

              <div className="bg-white/5 border border-white/10 rounded-xl p-4">

                <div className="text-2xl">
                  🤖
                </div>

                <p className="font-semibold mt-3">
                  AI Powered
                </p>

                <p className="text-xs text-slate-400 mt-1">
                  Automated image analysis
                </p>

              </div>


              <div className="bg-white/5 border border-white/10 rounded-xl p-4">

                <div className="text-2xl">
                  🎯
                </div>

                <p className="font-semibold mt-3">
                  Confidence
                </p>

                <p className="text-xs text-slate-400 mt-1">
                  Detection confidence scores
                </p>

              </div>


              <div className="bg-white/5 border border-white/10 rounded-xl p-4">

                <div className="text-2xl">
                  📜
                </div>

                <p className="font-semibold mt-3">
                  History
                </p>

                <p className="text-xs text-slate-400 mt-1">
                  Previous analyses saved
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* =================================
          Recent Activity
      ================================= */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Recent Detection Activity
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Latest road analysis results.
            </p>

          </div>

          <NavLink
            to="/history"
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
          >
            View Full History →
          </NavLink>

        </div>


        {history.length === 0 ? (

          <div className="text-center py-12 bg-slate-50 rounded-xl">

            <div className="text-5xl mb-4">
              📊
            </div>

            <h3 className="font-semibold text-slate-700">
              No Detection History
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              Analyze a road image to create your first record.
            </p>

            <NavLink
              to="/detection"
              className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
            >
              Start Detection
            </NavLink>

          </div>

        ) : (

          <div className="space-y-3">

            {history.slice(0, 5).map((item) => (

              <div
                key={item.id}
                className="road-card border border-slate-200 rounded-xl p-4"
              >

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 bg-blue-100 rounded-lg flex items-center justify-center">
                      📄
                    </div>

                    <div>

                      <p className="font-semibold text-slate-800">
                        {item.fileName}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        {item.date}
                      </p>

                    </div>

                  </div>


                  <div className="flex items-center gap-3">

                    <span className="bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                      🕳️ {item.damage}
                    </span>

                    <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-bold">
                      {item.confidence}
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

export default Dashboard;