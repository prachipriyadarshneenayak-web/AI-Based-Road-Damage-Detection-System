import { useEffect, useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { API_BASE } from "./api";

import Dashboard from "./pages/Dashboard";
import Detection from "./pages/Detection";
import History from "./pages/History";
import About from "./pages/About";
import Home from "./pages/Home";

function App() {
  // Backend status from GET /health (checked on load and every 30 s)
  const [backendOnline, setBackendOnline] = useState(null);

  useEffect(() => {
    const checkHealth = () => {
      fetch(`${API_BASE}/health`)
        .then((res) => setBackendOnline(res.ok))
        .catch(() => setBackendOnline(false));
    };

    checkHealth();
    const timer = setInterval(checkHealth, 30000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-white min-h-screen hidden md:flex flex-col">

        {/* Logo */}
        <div className="px-6 py-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold">
            🚧 RoadGuard AI
          </h1>

          <p className="text-xs text-slate-400 mt-1">
            Road Damage Detection
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">

          <p className="text-xs text-slate-500 uppercase mb-3 px-3">
            Main Menu
          </p>

          <div className="space-y-2">

            {/* Home */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              🏠
              <span>Home</span>
            </NavLink>

            {/* Dashboard */}
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              📊
              <span>Dashboard</span>
            </NavLink>

            {/* Detection */}
            <NavLink
              to="/detection"
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              🔍
              <span>Detection</span>
            </NavLink>

            {/* History - temporary */}
            <NavLink
              to="/history"
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              📜
              <span>History</span>
            </NavLink>

            {/* About - temporary */}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-lg ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              ℹ️
              <span>About</span>
            </NavLink>

          </div>

        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-slate-800">

          <div className="bg-slate-900 rounded-lg p-4">

            <p className="text-sm font-semibold">
              AI Detection System
            </p>

            <p className="text-xs text-slate-400 mt-1">
              Powered by YOLO
            </p>

          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1">

        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 md:px-8 py-5 flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-bold text-slate-800">
              RoadGuard AI
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              AI-Based Road Damage Detection System
            </p>

          </div>

          <div className="flex items-center gap-3">

            <div className="hidden sm:block text-right">

              <p className="text-sm font-semibold text-slate-700">
                Road Analysis
              </p>

              <p
                className={`text-xs ${
                  backendOnline === false
                    ? "text-red-600"
                    : backendOnline
                    ? "text-green-600"
                    : "text-slate-400"
                }`}
              >
                {backendOnline === false
                  ? "● Backend Offline"
                  : backendOnline
                  ? "● System Online"
                  : "● Checking..."}
              </p>

            </div>

            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              🤖
            </div>

          </div>

        </header>

        {/* Page Content */}
        <div className="p-6 md:p-8">

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/detection" element={<Detection />} />
            <Route path="/history" element={<History />} />
            <Route path="/about" element={<About />} />
          </Routes>

        </div>

      </main>

    </div>
  );
}

export default App;