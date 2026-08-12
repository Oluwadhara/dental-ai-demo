"use client";

import { useState } from "react";
import SimulatedHeatmap from "./components/SimulatedHeatmap";

interface AnalysisResult {
  prediction: string;
  confidence: number;
  observations: string[];
  explanation: string;
  recommendation: string;
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
  }

  async function analyzeImage() {
    if (!file) return;

    setLoading(true);
    setResult(null);
    setError("");

    const formData = new FormData();

    formData.append("image", file);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* NAVBAR */}

      <nav className="border-b border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <div>
            <h1 className="text-xl font-bold">
              Dental<span className="text-cyan-400">AI</span>
            </h1>

            <p className="text-xs text-slate-400">
              Dental Disease Detection Model
            </p>
          </div>

          <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs text-cyan-300">
            Research Model
          </div>

        </div>
      </nav>


      {/* HERO */}

      <section className="mx-auto max-w-6xl px-6 py-16">

        <div className="max-w-3xl">

          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-cyan-400">
            AI-Assisted Dental Radiography
          </p>

          <h2 className="text-4xl font-bold leading-tight md:text-6xl">
            Automated Dental Disease
            <span className="text-cyan-400">
              {" "}Detection
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Upload a panoramic dental X-ray to demonstrate
            the proposed AI-assisted diagnostic workflow.
          </p>

        </div>


        {/* MAIN CARD */}

        <div className="mt-12 grid gap-8 lg:grid-cols-2">

          {/* UPLOAD */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

            <h3 className="text-xl font-semibold">
              Upload Radiograph
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Upload a panoramic dental X-ray image.
            </p>


            {!preview && (

              <label className="mt-8 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 p-12 text-center transition hover:border-cyan-400">

                <div className="text-4xl">
                  🦷
                </div>

                <p className="mt-4 font-medium">
                  Click to upload
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  PNG, JPG or JPEG
                </p>

                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                  onChange={handleFileChange}
                />

              </label>

            )}


            {preview && (

              <div className="mt-8">

                <div className="overflow-hidden rounded-xl border border-slate-700 bg-black">

                  <img
                    src={preview}
                    alt="Dental X-ray preview"
                    className="max-h-[450px] w-full object-contain"
                  />

                  

                </div>


                <div className="mt-4 flex gap-3">

                  <button
                    onClick={analyzeImage}
                    disabled={loading}
                    className="flex-1 rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >

                    {loading
                      ? "Analyzing..."
                      : "Analyze X-ray"}

                  </button>


                  <button
                    onClick={reset}
                    className="rounded-lg border border-slate-700 px-5 py-3 text-slate-300 hover:bg-slate-800"
                  >
                    Reset
                  </button>

                </div>

              </div>

            )}

          </div>


          {/* RESULT */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

            <h3 className="text-xl font-semibold">
              Analysis Result
            </h3>


            {!result && !loading && (

              <div className="flex min-h-[400px] items-center justify-center text-center">

                <div>

                  <div className="text-5xl opacity-30">
                    ✦
                  </div>

                  <p className="mt-4 text-slate-500">
                    Analysis results will appear here.
                  </p>

                </div>

              </div>

            )}


            {loading && (

              <div className="flex min-h-[400px] items-center justify-center">

                <div className="text-center">

                  <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

                  <p className="mt-6 font-medium">
                    Analyzing radiograph
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Extracting visual features...
                  </p>

                </div>

              </div>

            )}


            {error && (

              <div className="mt-8 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                {error}
              </div>

            )}


            {result && (
  <div className="mt-6 space-y-6">

    {/* ============================= */}
    {/* PREDICTION */}
    {/* ============================= */}

    <div className="rounded-xl bg-slate-950 p-5">

      <div className="text-sm text-slate-400">
        Predicted Condition
      </div>

      <div className="mt-2 text-2xl font-bold text-cyan-400">
        {result.prediction}
      </div>

    </div>


    {/* ============================= */}
    {/* NORMAL / NO ABNORMALITY */}
    {/* ============================= */}

    {result.prediction === "No abnormality detected" ? (

      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6">

        <div className="text-lg font-semibold text-emerald-400">
          No abnormality detected
        </div>

        <p className="mt-2 text-sm text-slate-400">
          No significant dental abnormality was identified in the
          uploaded panoramic radiograph.
        </p>

      </div>

    ) : (

      /* ============================= */
      /* DISEASE RESULT */
      /* ============================= */

      <>

        {/* CONFIDENCE */}

        <div>

          <div className="flex justify-between text-sm">

            <span className="text-slate-400">
              AI Assessment
            </span>

            <span className="font-semibold text-white">
              {result.confidence}%
            </span>

          </div>

          <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-800">

            <div
              className="h-full rounded-full bg-cyan-400 transition-all"
              style={{
                width: `${result.confidence}%`
              }}
            />

          </div>

        </div>


        {/* OBSERVATIONS */}

        {result.observations && result.observations.length > 0 && (

          <div>

            <h4 className="mb-3 text-lg font-semibold">
              Observations
            </h4>

            <div className="space-y-2">

              {result.observations.map((observation, index) => (

                <div
                  key={index}
                  className="rounded-lg bg-slate-950 p-4 text-sm text-slate-300"
                >
                  • {observation}
                </div>

              ))}

            </div>

          </div>

        )}


        {/* AI EXPLANATION */}

        {result.explanation && (

          <div>

            <h4 className="mb-3 text-lg font-semibold">
              AI Explanation
            </h4>

            <p className="leading-7 text-slate-400">
              {result.explanation}
            </p>

          </div>

        )}


        {/* ============================= */}
        {/* SIMULATED GRAD-CAM HEATMAP */}
        {/* ============================= */}

        <div>

          <h4 className="mb-3 text-lg font-semibold">
            Explainable AI — Grad-CAM
          </h4>

          <div className="overflow-hidden rounded-xl border border-slate-700 bg-black">

            <div className="relative">

              {/* Original X-ray */}

              <img
                src={preview!}
                alt="Dental X-ray with Grad-CAM visualization"
                className="w-full object-contain"
              />

              {/* Simulated heatmap */}

              <div
                className="pointer-events-none absolute inset-0 opacity-50 mix-blend-screen"
                style={{
                  background:
                    "radial-gradient(circle at 72% 68%, rgba(255,0,0,0.85) 0%, rgba(255,80,0,0.65) 10%, rgba(255,200,0,0.35) 20%, transparent 35%), radial-gradient(circle at 30% 67%, rgba(255,0,0,0.65) 0%, rgba(255,140,0,0.4) 15%, transparent 32%)"
                }}
              />

            </div>

          </div>

          <p className="mt-3 text-xs text-slate-500">
            Illustrative Grad-CAM visualization for the prototype.
            Final heatmaps will be generated from the trained
            CNN–ViT model.
          </p>

        </div>


        {/* CLINICAL DECISION SUPPORT */}

        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-5">

          <h4 className="font-semibold text-cyan-400">
            Clinical Decision Support
          </h4>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            This system is intended to support, not replace,
            professional dental assessment.
          </p>

        </div>

      </>

    )}

  </div>
)}

          </div>

        </div>


        {/* SYSTEM ARCHITECTURE */}

        <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-8">

          <h3 className="text-xl font-semibold">
            Proposed System Architecture
          </h3>

          <div className="mt-8 grid gap-4 md:grid-cols-5">

            {[
              "Panoramic X-ray",
              "Preprocessing",
              "CNN + ViT",
              "Disease Classification",
              "Explainable AI",
            ].map((item, index) => (

              <div
                key={item}
                className="relative rounded-xl border border-slate-700 bg-slate-950 p-5 text-center"
              >

                <p className="text-sm font-medium">
                  {item}
                </p>

                {index < 4 && (
                  <span className="absolute -right-3 top-1/2 hidden text-cyan-400 md:block">
                    →
                  </span>
                )}

              </div>

            ))}

          </div>

        </div>


        {/* DISCLAIMER */}

        <p className="mt-8 text-center text-xs leading-5 text-slate-600">

          This application is a research model and is currently presented for demonstration and validation purposes. It does not replace independent clinical judgment or standard diagnostic protocols..

        </p>

      </section>

    </main>
  );
}