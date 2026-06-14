import { useState } from "react";

export default function PortfolioPage() {
  const [usn, setUsn] = useState("");
  const [template, setTemplate] = useState("professional");

  const generatePDF = () => {
        if (!usn.trim()) {
            alert("Please enter a USN");
            return;
        }

        window.open(
            `http://localhost:5000/api/portfolio/generate/${usn}?template=${template}`,
            "_blank"
        );
        };

    

  const generateDOCX = () => {
        if (!usn.trim()) {
            alert("Please enter a USN");
            return;
        }

        window.open(
            `http://localhost:5000/api/portfolio/generate/${usn}?format=docx&template=${template}`,
            "_blank"
        );
        };

        
  return (
    <div className="min-h-screen bg-[#050B1F] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-500/40 bg-blue-500/10 mb-6">
            <span className="h-2 w-2 rounded-full bg-blue-400"></span>
            <span className="text-sm tracking-widest text-blue-300">
              SMART PORTFOLIO MODULE
            </span>
          </div>

          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Portfolio Generator
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate AI-enhanced professional portfolios directly from
            student achievements and academic records.
          </p>
        </div>

        {/* Main Card */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

            <h2 className="text-2xl font-semibold mb-6">
              Student Details
            </h2>

            <label className="block text-sm text-gray-400 mb-2">
              University Seat Number (USN)
            </label>

            <input
              type="text"
              value={usn}
              onChange={(e) => setUsn(e.target.value)}
              placeholder="Enter student USN"
              className="w-full p-4 rounded-xl bg-[#0C1430] border border-blue-900 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="mt-6">
              <label className="block text-sm text-gray-400 mb-3">
                Portfolio Template
              </label>

              <div className="grid md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setTemplate("professional")}
                  className={`p-4 rounded-xl border transition ${
                    template === "professional"
                      ? "border-blue-500 bg-blue-500/20"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <h3 className="font-semibold">Professional</h3>
                  <p className="text-xs text-gray-400 mt-2">
                    Corporate Resume Style
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setTemplate("academic")}
                  className={`p-4 rounded-xl border transition ${
                    template === "academic"
                      ? "border-blue-500 bg-blue-500/20"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <h3 className="font-semibold">Academic</h3>
                  <p className="text-xs text-gray-400 mt-2">
                    Research Portfolio Style
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setTemplate("minimal")}
                  className={`p-4 rounded-xl border transition ${
                    template === "minimal"
                      ? "border-blue-500 bg-blue-500/20"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <h3 className="font-semibold">Minimal</h3>
                  <p className="text-xs text-gray-400 mt-2">
                    Clean One-Page Layout
                  </p>
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-8">

              <button
                onClick={generatePDF}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-[1.02] transition-all duration-300 py-4 rounded-xl font-semibold"
              >
                Generate PDF
              </button>

              <button
                onClick={generateDOCX}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-[1.02] transition-all duration-300 py-4 rounded-xl font-semibold"
              >
                Generate DOCX
              </button>

            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="font-semibold text-blue-300 mb-2">
              AI Enhancement
            </h3>
            <p className="text-gray-400 text-sm">
              Automatically improves achievement descriptions with
              professional resume-style language.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="font-semibold text-blue-300 mb-2">
              Multiple Formats
            </h3>
            <p className="text-gray-400 text-sm">
              Export portfolios in both PDF and DOCX formats.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="font-semibold text-blue-300 mb-2">
              Achievement Driven
            </h3>
            <p className="text-gray-400 text-sm">
              Portfolios are generated directly from approved student
              achievements stored in the platform.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}