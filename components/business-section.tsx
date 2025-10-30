"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function BusinessSection() {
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
    camera.position.z = 7

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)

    // Create pie chart segments
    const segments: THREE.Mesh[] = []
    const colors = [0xff6b6b, 0xffa500, 0xffd700, 0x00ff00]
    const percentages = [40, 30, 20, 10]

    let angle = 0
    percentages.forEach((percent, i) => {
      const geometry = new THREE.ConeGeometry(1.5, 0.5, 32, 1, true, angle, (percent / 100) * Math.PI * 2)
      const material = new THREE.MeshPhongMaterial({
        color: colors[i],
        emissive: colors[i],
      })
      const cone = new THREE.Mesh(geometry, material)
      cone.rotation.x = Math.PI / 2
      scene.add(cone)
      segments.push(cone)
      angle += (percent / 100) * Math.PI * 2
    })

    // Lighting
    scene.add(new THREE.PointLight(0xffffff, 1, 100))
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      segments.forEach((segment) => {
        segment.rotation.z += 0.01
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
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
          Business Model
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">Sustainable Growth with Multiple Revenue Streams</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20">
          <div className="bg-gradient-to-br from-orange-900/20 to-red-900/20 p-6 rounded-lg border border-orange-500/30">
            <h3 className="text-lg font-semibold text-orange-400 mb-3">💎 Freemium Model</h3>
            <p className="text-gray-300">Basic app free; premium features at $5-10/month per child</p>
          </div>
          <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 p-6 rounded-lg border border-red-500/30">
            <h3 className="text-lg font-semibold text-red-400 mb-3">📦 Hardware Sales</h3>
            <p className="text-gray-300">Hologram projector: $150-250/unit, bundled with subscriptions</p>
          </div>
          <div className="bg-gradient-to-br from-orange-900/20 to-yellow-900/20 p-6 rounded-lg border border-orange-500/30">
            <h3 className="text-lg font-semibold text-orange-400 mb-3">🤝 Partnerships</h3>
            <p className="text-gray-300">Schools/mosques institutional licensing; content affiliates</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-900/20 to-red-900/20 p-6 rounded-lg border border-yellow-500/30">
            <h3 className="text-lg font-semibold text-yellow-400 mb-3">📊 Upsell</h3>
            <p className="text-gray-300">Advanced modules and personalized coaching</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-8 rounded-lg border border-orange-500/50 text-center">
            <h3 className="text-2xl font-bold text-orange-400 mb-2">Year 1</h3>
            <p className="text-gray-300">10K users → $1M revenue</p>
          </div>
          <div className="bg-gradient-to-br from-red-900/30 to-orange-900/30 p-8 rounded-lg border border-red-500/50 text-center">
            <h3 className="text-2xl font-bold text-red-400 mb-2">Year 3</h3>
            <p className="text-gray-300">1M users via viral referrals</p>
          </div>
        </div>
      </div>
    </section>
  )
}
