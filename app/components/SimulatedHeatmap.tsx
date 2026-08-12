"use client";

interface SimulatedHeatmapProps {
  imageUrl: string;
}

export default function SimulatedHeatmap({
  imageUrl,
}: SimulatedHeatmapProps) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold text-white mb-3">
        Explainable AI — Grad-CAM Visualization
      </h3>

      <p className="text-sm text-slate-400 mb-4">
        Simulated visualization for prototype demonstration
      </p>

      <div className="relative w-full overflow-hidden rounded-xl border border-slate-700 bg-black">
        {/* Original X-ray */}
        <img
          src={imageUrl}
          alt="Dental X-ray with simulated Grad-CAM"
          className="block w-full h-auto"
        />

        {/* Simulated Grad-CAM */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-screen"
          style={{
            background: `
              radial-gradient(
                ellipse 14% 18% at 31% 67%,
                rgba(255, 0, 0, 0.85) 0%,
                rgba(255, 80, 0, 0.70) 25%,
                rgba(255, 180, 0, 0.45) 45%,
                transparent 75%
              ),

              radial-gradient(
                ellipse 13% 17% at 69% 68%,
                rgba(255, 0, 0, 0.90) 0%,
                rgba(255, 70, 0, 0.72) 25%,
                rgba(255, 180, 0, 0.45) 45%,
                transparent 75%
              ),

              radial-gradient(
                ellipse 10% 12% at 37% 64%,
                rgba(255, 230, 0, 0.65) 0%,
                rgba(255, 150, 0, 0.35) 40%,
                transparent 70%
              ),

              radial-gradient(
                ellipse 10% 12% at 63% 64%,
                rgba(255, 230, 0, 0.65) 0%,
                rgba(255, 150, 0, 0.35) 40%,
                transparent 70%
              ),

              radial-gradient(
                ellipse 18% 15% at 50% 72%,
                rgba(0, 80, 255, 0.25) 0%,
                rgba(0, 100, 255, 0.15) 45%,
                transparent 75%
              )
            `,
          }}
        />

        {/* Heatmap legend */}
        <div className="absolute bottom-3 right-3 rounded-lg bg-black/80 px-3 py-2 backdrop-blur-sm">
          <div className="text-xs text-white mb-1">
            Attention intensity
          </div>

          <div
            className="h-2 w-32 rounded-full"
            style={{
              background:
                "linear-gradient(to right, blue, cyan, lime, yellow, red)",
            }}
          />

          <div className="flex justify-between text-[10px] text-slate-300 mt-1">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      </div>
    </div>
  );
}