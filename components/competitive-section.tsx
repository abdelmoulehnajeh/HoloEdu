"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function CompetitiveSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0a0a0a)

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)

    // Create competitive advantage visualization
    const centerGeometry = new THREE.SphereGeometry(1, 32, 32)
    const centerMaterial = new THREE.MeshPhongMaterial({
      color: 0x667eea,
      emissive: 0x667eea,
    })
    const center = new THREE.Mesh(centerGeometry, centerMaterial)
    scene.add(center)

    // Surrounding competitors
    const competitors: THREE.Mesh[] = []
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2
      const x = Math.cos(angle) * 4
      const z = Math.sin(angle) * 4

      const geometry = new THREE.SphereGeometry(0.6, 32, 32)
      const material = new THREE.MeshPhongMaterial({
        color: 0x666666,
        emissive: 0x444444,
      })
      const sphere = new THREE.Mesh(geometry, material)
      sphere.position.set(x, 0, z)
      scene.add(sphere)
      competitors.push(sphere)
    }

    // Lighting
    scene.add(new THREE.PointLight(0x667eea, 1, 100))
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      center.rotation.x += 0.01
      center.rotation.y += 0.01

      competitors.forEach((comp, i) => {
        const angle = (i / competitors.length) * Math.PI * 2 + Date.now() * 0.0005
        comp.position.x = Math.cos(angle) * 4
        comp.position.z = Math.sin(angle) * 4
        comp.rotation.x += 0.005
        comp.rotation.y += 0.005
      })

      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationId)
      renderer.dispose()
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <section className="relative w-full min-h-screen bg-black py-20">
      <div ref={containerRef} className="absolute inset-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Competitive Advantage
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">Why HoloEdu Wins</p>

        <div className="mt-20 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-purple-500/30">
                <th className="px-4 py-3 text-purple-400">Feature</th>
                <th className="px-4 py-3 text-green-400">HoloEdu AI</th>
                <th className="px-4 py-3 text-gray-400">Competitors</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "AI Time Management", holoedu: "✓", competitor: "✗" },
                { feature: "Hologram Immersion", holoedu: "✓", competitor: "✗" },
                { feature: "Islamic Curriculum", holoedu: "✓ Full", competitor: "✗ Limited" },
                { feature: "Personalized Avatars", holoedu: "✓", competitor: "✗" },
                { feature: "Engagement Boost", holoedu: "✓ 30-50%", competitor: "✗ Standard" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-purple-500/10 hover:bg-purple-900/10">
                  <td className="px-4 py-3 text-gray-300">{row.feature}</td>
                  <td className="px-4 py-3 text-green-400 font-semibold">{row.holoedu}</td>
                  <td className="px-4 py-3 text-gray-500">{row.competitor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-8 rounded-lg border border-purple-500/50 text-center">
          <p className="text-xl text-purple-300">We're not competing—we're redefining the game</p>
        </div>
      </div>
    </section>
  )
}
