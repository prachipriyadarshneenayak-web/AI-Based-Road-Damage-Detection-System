import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";

function History() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const loadHistory = () => {
    const savedHistory = JSON.parse(
      localStorage.getItem("detectionHistory") || "[]"
    );

    setHistory(savedHistory);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // Clear complete history
  const handleClearHistory = () => {
    if (history.length === 0) {
      return;
    }

    const confirmClear = window.confirm(
      "Are you sure you want to clear all detection history?"
    );

    if (confirmClear) {
      localStorage.removeItem("detectionHistory");
      setHistory([]);
    }
  };

  // Filter history
  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const matchesSearch =
        item.fileName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        item.damage
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || item.damage === filter;

      return matchesSearch && matchesFilter;
    });
  }, [history, search, filter]);

  // Statistics
  const totalDetections = history.length;

  const potholes = history.filter(
    (item) => item.damage === "Pothole"
  ).length;

  const cracks = history.filter(
    (item) =>
      item.damage === "Crack" ||
      item.damage === "Longitudinal Crack" ||
      item.damage === "Transverse Crack" ||
      item.damage === "Alligator Crack"
  ).length;

  const averageConfidence =
    history.length > 0
      ? Math.round(
          history.reduce(
            (total, item) =>
              total + parseFloat(item.confidence || 0),
            0
          ) / history.length
        )
      : 0;

  return (
    <div className="space-y-6 page-enter">

      {/* =================================
          Page Header
      ================================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <div>

          <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider">
            Records
          </p>

          <h1 className="text-3xl font-bold text-slate-800 mt-1">
            Detection History
          </h1>

          <p className="text-slate-500 mt-2">
            Review and manage previous road damage detection results.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <NavLink
            to="/detection"
            className="road-button bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
          >
            🔍 New Detection
          </NavLink>

          <button
            onClick={handleClearHistory}
            disabled={history.length === 0}
            className="px-5 py-3 rounded-xl font-semibold border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            🗑️ Clear History
          </button>

        </div>

      </div>


      {/* =================================
          Statistics
      ================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* Total */}
        <div className="road-card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Total Detections
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {totalDetections}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                All analyzed images
              </p>

            </div>

            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
              📊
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
                {potholes}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Pothole detections
              </p>

            </div>

            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
              🕳️
            </div>

          </div>

        </div>


        {/* Cracks */}
        <div className="road-card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Cracks
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-2">
                {cracks}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Crack detections
              </p>

            </div>

            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-2xl">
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
                {history.length > 0
                  ? `${averageConfidence}%`
                  : "--"}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Model confidence
              </p>

            </div>

            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
              🎯
            </div>

          </div>

        </div>

      </div>


      {/* =================================
          Search & Filter
      ================================= */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">

        <div className="flex flex-col lg:flex-row gap-4">

          {/* Search */}
          <div className="flex-1">

            <label className="text-sm font-semibold text-slate-700">
              Search Records
            </label>

            <div className="relative mt-2">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                🔎
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by file name or damage type..."
                className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

            </div>

          </div>


          {/* Filter */}
          <div className="w-full lg:w-64">

            <label className="text-sm font-semibold text-slate-700">
              Damage Type
            </label>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            >
              <option value="All">All Damage Types</option>
              <option value="Pothole">Potholes</option>
              <option value="Crack">Cracks</option>
              <option value="Longitudinal Crack">
                Longitudinal Crack
              </option>
              <option value="Transverse Crack">
                Transverse Crack
              </option>
              <option value="Alligator Crack">
                Alligator Crack
              </option>
            </select>

          </div>

        </div>

      </div>


      {/* =================================
          History Records
      ================================= */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-6 border-b border-slate-200">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

            <div>

              <h2 className="text-xl font-bold text-slate-800">
                Analysis Records
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                {filteredHistory.length} record
                {filteredHistory.length !== 1 ? "s" : ""} found
              </p>

            </div>

            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-2 rounded-full font-semibold">
              {totalDetections} Total
            </span>

          </div>

        </div>


        {/* Empty State */}
        {history.length === 0 ? (

          <div className="py-16 text-center px-6">

            <div className="w-20 h-20 mx-auto bg-slate-100 rounded-2xl flex items-center justify-center text-4xl">
              📊
            </div>

            <h3 className="text-xl font-semibold text-slate-700 mt-5">
              No Detection History
            </h3>

            <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto">
              Analyze your first road image to create a detection
              record. Your results will appear here.
            </p>

            <NavLink
              to="/detection"
              className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              🔍 Start Detection
            </NavLink>

          </div>

        ) : filteredHistory.length === 0 ? (

          /* No Search Results */
          <div className="py-16 text-center px-6">

            <div className="text-5xl">
              🔎
            </div>

            <h3 className="text-lg font-semibold text-slate-700 mt-4">
              No Matching Records
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              Try changing your search or filter.
            </p>

          </div>

        ) : (

          <div className="p-6 space-y-4">

            {filteredHistory.map((item, index) => (

              <div
                key={item.id}
                className="road-card border border-slate-200 rounded-2xl p-5"
              >

                <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">

                  {/* Record */}
                  <div className="md:col-span-2 flex items-center gap-4">

                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-xl shrink-0">
                      📄
                    </div>

                    <div className="min-w-0">

                      <p className="text-xs text-slate-400 uppercase font-semibold">
                        Record #{history.length - index}
                      </p>

                      <p className="font-semibold text-slate-800 mt-1 truncate">
                        {item.fileName}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        {item.date}
                      </p>

                    </div>

                  </div>


                  {/* Damage */}
                  <div>

                    <p className="text-xs text-slate-400 uppercase font-semibold">
                      Damage Type
                    </p>

                    <span className="inline-flex items-center mt-2 bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                      🕳️ {item.damage}
                    </span>

                  </div>


                  {/* Confidence */}
                  <div>

                    <p className="text-xs text-slate-400 uppercase font-semibold">
                      Confidence
                    </p>

                    <p className="text-lg font-bold text-green-600 mt-2">
                      {item.confidence}
                    </p>

                  </div>


                  {/* Status */}
                  <div>

                    <p className="text-xs text-slate-400 uppercase font-semibold">
                      Status
                    </p>

                    <span className="inline-flex items-center mt-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                      ✓ Detected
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

export default History;