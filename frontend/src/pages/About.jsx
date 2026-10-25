function About() {
  return (
    <div className="space-y-6 page-enter">

      {/* =================================
          Page Header
      ================================= */}
      <div className="flex items-center gap-4">

        <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl">
          ℹ️
        </div>

        <div>
          <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider">
            Project Information
          </p>

          <h1 className="text-3xl font-bold text-slate-800 mt-1">
            About RoadGuard AI
          </h1>

          <p className="text-slate-500 mt-1">
            AI-Based Road Damage Detection System
          </p>
        </div>

      </div>


      {/* =================================
          Hero / Overview
      ================================= */}
      <section className="relative overflow-hidden bg-slate-900 rounded-3xl text-white p-8 md:p-12">

        <div className="hero-glow -top-25 -right-20"></div>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">

          <div className="lg:col-span-2">

            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold">
              🤖 Intelligent Road Analysis
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold mt-6 leading-tight">
              Making Road Inspection
              <span className="text-blue-400"> Smarter with AI</span>
            </h2>

            <p className="text-slate-300 leading-7 mt-5 max-w-2xl">
              RoadGuard AI is an AI-powered road damage detection
              system designed to analyze road images and identify
              visible damage such as potholes and different types
              of road cracks.
            </p>

            <p className="text-slate-400 leading-7 mt-3 max-w-2xl">
              The system combines modern web technologies with
              computer vision and deep learning to provide
              automated road analysis and confidence-based
              detection results.
            </p>

          </div>


          <div className="flex justify-center">

            <div className="float-animation w-48 h-48 md:w-56 md:h-56 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center">

              <div className="w-36 h-36 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center">

                <span className="text-7xl">
                  🚧
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =================================
          Project Objective
      ================================= */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Objective */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">

          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
            🎯
          </div>

          <h2 className="text-xl font-bold text-slate-800 mt-5">
            Project Objective
          </h2>

          <p className="text-slate-500 leading-7 mt-3">
            The main objective of RoadGuard AI is to reduce the
            effort and time required for manual road inspection
            by automatically detecting visible road damage from
            images.
          </p>

          <div className="space-y-3 mt-5">

            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <p className="text-sm text-slate-600">
                Detect common road surface damage automatically.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <p className="text-sm text-slate-600">
                Provide confidence scores for AI predictions.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <p className="text-sm text-slate-600">
                Maintain records of previous detection results.
              </p>
            </div>

          </div>

        </div>


        {/* Benefits */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">

          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
            🚀
          </div>

          <h2 className="text-xl font-bold text-slate-800 mt-5">
            Key Benefits
          </h2>

          <p className="text-slate-500 leading-7 mt-3">
            AI-based road analysis can help make road monitoring
            faster, more consistent and easier to manage.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-5">

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-2xl">⚡</p>
              <p className="font-semibold text-slate-700 mt-2">
                Faster Analysis
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-2xl">🎯</p>
              <p className="font-semibold text-slate-700 mt-2">
                Consistent Detection
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-2xl">📊</p>
              <p className="font-semibold text-slate-700 mt-2">
                Smart Reporting
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-2xl">🌐</p>
              <p className="font-semibold text-slate-700 mt-2">
                Scalable System
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* =================================
          Detection Workflow
      ================================= */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">

        <div className="text-center mb-8">

          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            System Workflow
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-2">
            How RoadGuard AI Works
          </h2>

          <p className="text-slate-500 mt-2">
            From image upload to AI-powered road damage detection.
          </p>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* Step 1 */}
          <div className="text-center">

            <div className="w-14 h-14 mx-auto rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold">
              1
            </div>

            <h3 className="font-bold text-slate-800 mt-4">
              Upload
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              User uploads a road image for analysis.
            </p>

          </div>


          {/* Step 2 */}
          <div className="text-center">

            <div className="w-14 h-14 mx-auto rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xl font-bold">
              2
            </div>

            <h3 className="font-bold text-slate-800 mt-4">
              Processing
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Backend receives and processes the image.
            </p>

          </div>


          {/* Step 3 */}
          <div className="text-center">

            <div className="w-14 h-14 mx-auto rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xl font-bold">
              3
            </div>

            <h3 className="font-bold text-slate-800 mt-4">
              AI Detection
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              YOLO model identifies visible road damage.
            </p>

          </div>


          {/* Step 4 */}
          <div className="text-center">

            <div className="w-14 h-14 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xl font-bold">
              4
            </div>

            <h3 className="font-bold text-slate-800 mt-4">
              Results
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Detection type and confidence are displayed.
            </p>

          </div>

        </div>

      </section>


      {/* =================================
          Technology Stack
      ================================= */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">

        <div className="mb-7">

          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Technology
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-2">
            Technology Stack
          </h2>

          <p className="text-slate-500 mt-2">
            Technologies used to build the RoadGuard AI system.
          </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {/* Frontend */}
          <div className="road-card bg-blue-50 border border-blue-100 rounded-2xl p-5">

            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
              ⚛️
            </div>

            <p className="text-sm text-blue-600 font-semibold mt-4">
              Frontend
            </p>

            <h3 className="text-lg font-bold text-slate-800 mt-1">
              React
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              React with Tailwind CSS for the user interface.
            </p>

          </div>


          {/* Backend */}
          <div className="road-card bg-green-50 border border-green-100 rounded-2xl p-5">

            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
              🐍
            </div>

            <p className="text-sm text-green-600 font-semibold mt-4">
              Backend
            </p>

            <h3 className="text-lg font-bold text-slate-800 mt-1">
              FastAPI
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Python-based API for image processing and AI integration.
            </p>

          </div>


          {/* AI */}
          <div className="road-card bg-purple-50 border border-purple-100 rounded-2xl p-5">

            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-2xl">
              🤖
            </div>

            <p className="text-sm text-purple-600 font-semibold mt-4">
              AI Model
            </p>

            <h3 className="text-lg font-bold text-slate-800 mt-1">
              YOLO
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Real-time object detection for road damage identification.
            </p>

          </div>


          {/* Dataset */}
          <div className="road-card bg-orange-50 border border-orange-100 rounded-2xl p-5">

            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
              🗂️
            </div>

            <p className="text-sm text-orange-600 font-semibold mt-4">
              Dataset
            </p>

            <h3 className="text-lg font-bold text-slate-800 mt-1">
              RDD2022
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Road damage images used for training and evaluation.
            </p>

          </div>

        </div>

      </section>


      {/* =================================
          Detection Categories
      ================================= */}
      <section className="bg-slate-900 rounded-2xl shadow-sm p-6 md:p-8 text-white">

        <div className="mb-7">

          <p className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
            AI Detection Classes
          </p>

          <h2 className="text-2xl md:text-3xl font-bold mt-2">
            Road Damage Categories
          </h2>

          <p className="text-slate-400 mt-2">
            The system is designed to identify major road surface damage categories.
          </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <p className="text-3xl">🕳️</p>
            <p className="font-bold mt-3">
              Potholes
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Road surface potholes
            </p>
            <span className="inline-block mt-3 text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded">
              D40
            </span>
          </div>


          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <p className="text-3xl">↕️</p>
            <p className="font-bold mt-3">
              Longitudinal Crack
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Cracks along the road direction
            </p>
            <span className="inline-block mt-3 text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
              D00
            </span>
          </div>


          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <p className="text-3xl">↔️</p>
            <p className="font-bold mt-3">
              Transverse Crack
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Cross-road surface cracks
            </p>
            <span className="inline-block mt-3 text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
              D10
            </span>
          </div>


          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <p className="text-3xl">🕸️</p>
            <p className="font-bold mt-3">
              Alligator Crack
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Network-like surface cracks
            </p>
            <span className="inline-block mt-3 text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">
              D20
            </span>
          </div>

        </div>

      </section>


      {/* =================================
          Future Scope
      ================================= */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8">

        <div className="mb-6">

          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Future Scope
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-2">
            Future Improvements
          </h2>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="flex gap-4 bg-slate-50 rounded-xl p-5">
            <span className="text-2xl">🗺️</span>

            <div>
              <h3 className="font-bold text-slate-800">
                Location-Based Reporting
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Store GPS location of detected road damage for mapping
                and maintenance planning.
              </p>
            </div>
          </div>


          <div className="flex gap-4 bg-slate-50 rounded-xl p-5">
            <span className="text-2xl">☁️</span>

            <div>
              <h3 className="font-bold text-slate-800">
                Cloud Deployment
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Deploy the system online so road images can be analyzed
                from anywhere.
              </p>
            </div>
          </div>


          <div className="flex gap-4 bg-slate-50 rounded-xl p-5">
            <span className="text-2xl">📱</span>

            <div>
              <h3 className="font-bold text-slate-800">
                Mobile Integration
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Extend the system to mobile devices for field-level
                road inspection.
              </p>
            </div>
          </div>


          <div className="flex gap-4 bg-slate-50 rounded-xl p-5">
            <span className="text-2xl">📈</span>

            <div>
              <h3 className="font-bold text-slate-800">
                Advanced Analytics
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Generate reports and analytics to support road
                maintenance decisions.
              </p>
            </div>
          </div>

        </div>

      </section>


      {/* =================================
          Final CTA
      ================================= */}
      <section className="bg-blue-600 rounded-2xl text-white text-center p-8 md:p-10">

        <div className="text-4xl">
          🚧
        </div>

        <h2 className="text-2xl md:text-3xl font-bold mt-4">
          RoadGuard AI
        </h2>

        <p className="text-blue-100 max-w-2xl mx-auto mt-3">
          Using artificial intelligence to make road inspection
          faster, smarter and more efficient.
        </p>

      </section>

    </div>
  );
}

export default About;