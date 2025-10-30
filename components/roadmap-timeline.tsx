"use client"

export default function RoadmapTimeline() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
          Roadmap & Milestones
        </h2>

        <div className="space-y-8">
          {[
            {
              quarter: "Q4 2025",
              title: "MVP Development",
              desc: "App + prototype hologram development and initial testing",
            },
            {
              quarter: "Q1 2026",
              title: "Beta Testing",
              desc: "500 families pilot program; AI model training and refinement",
            },
            {
              quarter: "Q2 2026",
              title: "MEA Launch",
              desc: "Launch in Middle East markets; partnerships with schools and mosques",
            },
            {
              quarter: "Q3 2026",
              title: "Global Expansion",
              desc: "International rollout; hologram hardware production at scale",
            },
          ].map((milestone, i) => (
            <div key={i} className="flex gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500">
                  <span className="text-white font-bold">{i + 1}</span>
                </div>
              </div>
              <div className="flex-grow p-6 border border-blue-400/30 rounded-lg bg-blue-400/5 hover:bg-blue-400/10 transition">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-lg font-bold text-blue-400">{milestone.quarter}</span>
                  <h3 className="text-2xl font-bold text-cyan-400">{milestone.title}</h3>
                </div>
                <p className="text-gray-400">{milestone.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 border-2 border-cyan-400 rounded-lg bg-cyan-400/10 text-center">
          <h3 className="text-3xl font-bold text-cyan-400 mb-3">50K Users Target</h3>
          <p className="text-xl text-gray-300">By end of Year 1 with 80% Quran retention rate</p>
        </div>
      </div>
    </section>
  )
}
