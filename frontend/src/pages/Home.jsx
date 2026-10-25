import { NavLink } from "react-router-dom";

function Home() {
  return (
    <div className="space-y-16 page-enter">

      {/* =========================
          Hero Section
      ========================== */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white">

        {/* Background Gradient */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-600/30 via-slate-900 to-slate-950"></div>

        {/* Glow */}
        <div className="hero-glow -top-25 -right-20"></div>

        <div className="relative px-6 py-16 md:px-12 md:py-20">

          <div className="max-w-3xl">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🤖 AI-Powered Road Analysis
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Detect Road Damage
              <span className="text-blue-400"> Smarter.</span>
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-lg md:text-xl mt-6 leading-8 max-w-2xl">
              RoadGuard AI uses computer vision and deep learning to
              identify potholes and road cracks from road images.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              <NavLink
                to="/detection"
                className="road-button bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold shadow-lg"
              >
                🔍 Start Detection
              </NavLink>

              <NavLink
                to="/about"
                className="road-button border border-slate-600 hover:bg-slate-800 px-6 py-3 rounded-xl font-semibold"
              >
                Learn More →
              </NavLink>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          Introduction
      ========================== */}
      <section>

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            About RoadGuard AI
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2">
            Making Roads Safer with AI
          </h2>

          <p className="text-slate-500 mt-4 leading-7">
            RoadGuard AI helps identify road damage quickly and
            efficiently by analyzing road images using artificial
            intelligence and computer vision.
          </p>

        </div>

      </section>


      {/* =========================
          Features
      ========================== */}
      <section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Feature 1 */}
          <div className="road-card bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-3xl">
              🤖
            </div>

            <h3 className="text-xl font-bold text-slate-800 mt-5">
              AI Detection
            </h3>

            <p className="text-slate-500 mt-3 leading-6">
              Analyze road images using computer vision and
              deep learning technology.
            </p>

          </div>


          {/* Feature 2 */}
          <div className="road-card bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center text-3xl">
              🕳️
            </div>

            <h3 className="text-xl font-bold text-slate-800 mt-5">
              Damage Detection
            </h3>

            <p className="text-slate-500 mt-3 leading-6">
              Identify common road problems such as potholes
              and different types of cracks.
            </p>

          </div>


          {/* Feature 3 */}
          <div className="road-card bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl">
              📊
            </div>

            <h3 className="text-xl font-bold text-slate-800 mt-5">
              Smart Analytics
            </h3>

            <p className="text-slate-500 mt-3 leading-6">
              View detection results, confidence scores and
              previous analysis through the dashboard.
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          How It Works
      ========================== */}
      <section className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 shadow-sm">

        <div className="text-center mb-10">

          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Simple Process
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            How RoadGuard AI Works
          </h2>

          <p className="text-slate-500 mt-3">
            Analyze road damage in three simple steps.
          </p>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Step 1 */}
          <div className="text-center">

            <div className="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
              1
            </div>

            <h3 className="text-lg font-bold text-slate-800 mt-4">
              Upload Image
            </h3>

            <p className="text-slate-500 mt-2">
              Upload a clear image of the road you want to analyze.
            </p>

          </div>


          {/* Step 2 */}
          <div className="text-center">

            <div className="w-16 h-16 mx-auto bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-2xl font-bold">
              2
            </div>

            <h3 className="text-lg font-bold text-slate-800 mt-4">
              AI Analysis
            </h3>

            <p className="text-slate-500 mt-2">
              The AI model analyzes the image and identifies
              possible road damage.
            </p>

          </div>


          {/* Step 3 */}
          <div className="text-center">

            <div className="w-16 h-16 mx-auto bg-green-100 text-green-600 rounded-full flex items-center justify-center text-2xl font-bold">
              3
            </div>

            <h3 className="text-lg font-bold text-slate-800 mt-4">
              Get Results
            </h3>

            <p className="text-slate-500 mt-2">
              View detected damage and confidence score instantly.
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          Damage Types
      ========================== */}
      <section>

        <div className="text-center mb-8">

          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Detection Categories
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            What Can We Detect?
          </h2>

          <p className="text-slate-500 mt-3">
            RoadGuard AI is designed to identify multiple types of
            common road surface damage.
          </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {/* Potholes */}
          <div className="road-card bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">

            <div className="text-4xl">
              🕳️
            </div>

            <h3 className="font-bold text-slate-800 mt-4">
              Potholes
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Road surface potholes
            </p>

          </div>


          {/* Longitudinal */}
          <div className="road-card bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">

            <div className="text-4xl">
              ↕️
            </div>

            <h3 className="font-bold text-slate-800 mt-4">
              Longitudinal Cracks
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Cracks running along the road
            </p>

          </div>


          {/* Transverse */}
          <div className="road-card bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">

            <div className="text-4xl">
              ↔️
            </div>

            <h3 className="font-bold text-slate-800 mt-4">
              Transverse Cracks
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Cross-road surface cracks
            </p>

          </div>


          {/* Alligator */}
          <div className="road-card bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">

            <div className="text-4xl">
              🕸️
            </div>

            <h3 className="font-bold text-slate-800 mt-4">
              Alligator Cracks
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Network-like road cracks
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          AI Technology Section
      ========================== */}
      <section className="bg-slate-900 rounded-3xl text-white p-8 md:p-12 overflow-hidden relative">

        <div className="hero-glow -bottom-30 -left-20"></div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          <div>

            <p className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
              Intelligent Road Analysis
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Powered by Computer Vision
            </h2>

            <p className="text-slate-300 mt-5 leading-7">
              RoadGuard AI combines modern web technologies with
              artificial intelligence to analyze road images and
              identify visible damage automatically.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-7">

              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-2xl font-bold text-blue-400">
                  YOLO
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Object Detection
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-2xl font-bold text-green-400">
                  AI
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Intelligent Analysis
                </p>
              </div>

            </div>

          </div>


          <div className="flex justify-center">

            <div className="float-animation w-56 h-56 md:w-64 md:h-64 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center">

              <div className="w-40 h-40 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center">

                <div className="text-7xl">
                  🤖
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          CTA
      ========================== */}
      <section className="bg-blue-600 rounded-3xl px-6 py-12 md:px-12 text-center text-white shadow-lg">

        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Analyze a Road?
        </h2>

        <p className="text-blue-100 mt-3 max-w-xl mx-auto">
          Upload a road image and let RoadGuard AI identify
          potential road damage.
        </p>

        <NavLink
          to="/detection"
          className="road-button inline-block mt-7 bg-white text-blue-600 hover:bg-blue-50 px-7 py-3 rounded-xl font-bold"
        >
          Start Road Analysis →
        </NavLink>

      </section>

    </div>
  );
}

export default Home;