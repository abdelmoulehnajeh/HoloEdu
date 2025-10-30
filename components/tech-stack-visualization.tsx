"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function TechStackVisualization() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 8

    // Tech stack layers
    const layers = [
      { name: "AI Model", color: 0xff00ff, y: 2 },
      { name: "Hologram Tech", color: 0x00ffff, y: 0 },
      { name: "Integration", color: 0x00ff88, y: -2 },
      { name: "Security", color: 0xffff00, y: -4 },
    ]

    layers.forEach((layer) => {
      const geometry = new THREE.CylinderGeometry(2, 2, 0.4, 32)
      const material = new THREE.MeshPhongMaterial({
        color: layer.color,
        emissive: layer.color,
        transparent: true,
        opacity: 0.6,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.y = layer.y
      scene.add(mesh)
    })

    // Lighting
    const light = new THREE.PointLight(0xffffff, 1)
    light.position.set(5, 5, 5)
    scene.add(light)

    const ambientLight = new THREE.AmbientLight(0x404040)
    scene.add(ambientLight)

    let time = 0
    const animate = () => {
      requestAnimationFrame(animate)
      time += 0.01

      scene.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.geometry instanceof THREE.CylinderGeometry) {
          child.rotation.z += 0.01
        }
      })

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center py-20">
      <div ref={containerRef} className="absolute inset-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="h-96" />
          <div>
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Technology Stack
            </h2>
            <p className="text-xl text-gray-300 mb-6">Cutting-Edge AI Meets Immersive Holograms</p>
            <div className="space-y-6">
              <div className="p-4 border-l-4 border-purple-400 bg-purple-400/10 rounded">
                <h3 className="text-lg font-bold text-purple-400 mb-2">AI Model</h3>
                <p className="text-gray-300">
                  Custom-built for time management, personalization, and Quran recitation feedback
                </p>
              </div>
              <div className="p-4 border-l-4 border-cyan-400 bg-cyan-400/10 rounded">
                <h3 className="text-lg font-bold text-cyan-400 mb-2">Hologram Technology</h3>
                <p className="text-gray-300">Portable projector creates 3D projections for face-to-face interactions</p>
              </div>
              <div className="p-4 border-l-4 border-green-400 bg-green-400/10 rounded">
                <h3 className="text-lg font-bold text-green-400 mb-2">Integration</h3>
                <p className="text-gray-300">
                  App scans face → AI generates avatar → Projector beams content in real-time
                </p>
              </div>
              <div className="p-4 border-l-4 border-yellow-400 bg-yellow-400/10 rounded">
                <h3 className="text-lg font-bold text-yellow-400 mb-2">Security</h3>
                <p className="text-gray-300">End-to-end encryption compliant with global privacy standards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
