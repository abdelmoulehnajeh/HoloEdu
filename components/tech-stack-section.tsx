"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function TechStackSection() {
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

    // Create tech stack visualization
    const layers: THREE.Mesh[] = []
    const colors = [0xff6b6b, 0xffa500, 0xffd700, 0x00ff00]

    colors.forEach((color, i) => {
      const geometry = new THREE.CylinderGeometry(2 - i * 0.3, 2 - i * 0.3, 0.5, 32)
      const material = new THREE.MeshPhongMaterial({
        color,
        emissive: color,
        shininess: 100,
      })
      const cylinder = new THREE.Mesh(geometry, material)
      cylinder.position.y = i * 0.7 - 1
      scene.add(cylinder)
      layers.push(cylinder)
    })

    // Lighting
    const light = new THREE.PointLight(0xffffff, 1, 100)
    light.position.set(5, 5, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      layers.forEach((layer, i) => {
        layer.rotation.z += i % 2 === 0 ? 0.01 : -0.01
        layer.scale.x = 1 + Math.sin(Date.now() * 0.001 + i) * 0.1
        layer.scale.y = 1 + Math.sin(Date.now() * 0.001 + i) * 0.1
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
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
          Technology Stack
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">Cutting-Edge AI Meets Immersive Holograms</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20">
          <div className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 p-6 rounded-lg border border-yellow-500/30">
            <h3 className="text-lg font-semibold text-yellow-400 mb-3">🤖 AI Model</h3>
            <p className="text-gray-300">
              Custom-built for time management, personalization, and Quran recitation feedback
            </p>
          </div>
          <div className="bg-gradient-to-br from-orange-900/20 to-yellow-900/20 p-6 rounded-lg border border-orange-500/30">
            <h3 className="text-lg font-semibold text-orange-400 mb-3">🔮 Hologram Tech</h3>
            <p className="text-gray-300">Portable projector box creates 3D projections for face-to-face interactions</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-900/20 to-amber-900/20 p-6 rounded-lg border border-yellow-500/30">
            <h3 className="text-lg font-semibold text-yellow-400 mb-3">🔗 Integration</h3>
            <p className="text-gray-300">App scans face → AI generates avatar → Projector beams content in real-time</p>
          </div>
          <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/20 p-6 rounded-lg border border-amber-500/30">
            <h3 className="text-lg font-semibold text-amber-400 mb-3">🔒 Security</h3>
            <p className="text-gray-300">End-to-end encryption for child data with global privacy compliance</p>
          </div>
        </div>
      </div>
    </section>
  )
}
