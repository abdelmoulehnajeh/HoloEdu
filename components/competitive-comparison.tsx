"use client"

export default function CompetitiveComparison() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-black to-purple-900/20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Competitive Advantage
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-purple-400">
                <th className="text-left py-4 px-6 text-purple-400 font-bold">Feature</th>
                <th className="text-center py-4 px-6 text-cyan-400 font-bold">HoloEdu AI</th>
                <th className="text-center py-4 px-6 text-gray-400 font-bold">Competitors</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "AI Time Management", holoedu: "✓", competitors: "✗" },
                { feature: "Hologram Immersion", holoedu: "✓", competitors: "✗" },
                { feature: "Islamic Curriculum", holoedu: "✓ Full", competitors: "✗ None" },
                { feature: "Personalized Avatars", holoedu: "✓", competitors: "✗" },
                { feature: "Engagement Boost", holoedu: "✓ 30-50%", competitors: "✗ Standard" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-gray-700 hover:bg-purple-400/5 transition">
                  <td className="py-4 px-6 text-gray-300 font-semibold">{row.feature}</td>
                  <td className="py-4 px-6 text-center text-green-400 font-bold text-lg">{row.holoedu}</td>
                  <td className="py-4 px-6 text-center text-red-400 font-bold text-lg">{row.competitors}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 p-8 border-2 border-purple-400 rounded-lg bg-purple-400/10 text-center">
          <p className="text-2xl font-bold text-purple-300">We're not competing—we're redefining the game</p>
        </div>
      </div>
    </section>
  )
}
