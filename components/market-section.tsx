"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function MarketSection() {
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
    camera.position.z = 8

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)

    // Create bar chart visualization
    const bars: THREE.Mesh[] = []
    const data = [
      { height: 3, color: 0x28a745, label: "$200B" },
      { height: 2.5, color: 0x20c997, label: "18-20%" },
      { height: 2, color: 0x17a2b8, label: "$27B" },
      { height: 3.5, color: 0x007bff, label: "500M+" },
    ]

    data.forEach((item, i) => {
      const geometry = new THREE.BoxGeometry(0.8, item.height, 0.8)
      const material = new THREE.MeshPhongMaterial({
        color: item.color,
        emissive: item.color,
      })
      const bar = new THREE.Mesh(geometry, material)
      bar.position.x = (i - 1.5) * 2
      bar.position.y = item.height / 2 - 1
      scene.add(bar)
      bars.push(bar)
    })

    // Lighting
    scene.add(new THREE.PointLight(0xffffff, 1, 100))
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      bars.forEach((bar, i) => {
        bar.rotation.x += 0.005
        bar.rotation.y += 0.005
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
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
          Market Opportunity
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">Tapping into a Booming $200B+ EdTech Market</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20">
          <div className="bg-gradient-to-br from-green-900/20 to-teal-900/20 p-6 rounded-lg border border-green-500/30">
            <h3 className="text-lg font-semibold text-green-400 mb-3">Global EdTech</h3>
            <p className="text-gray-300">Growing to $700B+ by 2035 with 18-20% annual growth rate</p>
          </div>
          <div className="bg-gradient-to-br from-teal-900/20 to-cyan-900/20 p-6 rounded-lg border border-teal-500/30">
            <h3 className="text-lg font-semibold text-teal-400 mb-3">Islamic/MEA Focus</h3>
            <p className="text-gray-300">Middle East EdTech from $11-12B to $27B by 2033</p>
          </div>
          <div className="bg-gradient-to-br from-green-900/20 to-cyan-900/20 p-6 rounded-lg border border-green-500/30">
            <h3 className="text-lg font-semibold text-green-400 mb-3">Saudi Arabia</h3>
            <p className="text-gray-300">From $2.3B to $6.8B in EdTech investment</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-900/20 to-teal-900/20 p-6 rounded-lg border border-cyan-500/30">
            <h3 className="text-lg font-semibold text-cyan-400 mb-3">Underserved Niche</h3>
            <p className="text-gray-300">Few platforms combine AI, holograms, and Islamic education</p>
          </div>
        </div>
      </div>
    </section>
  )
}
