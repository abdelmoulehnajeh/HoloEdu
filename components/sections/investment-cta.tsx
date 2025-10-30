"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function InvestmentCTA() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 2 / 400, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth / 2, 400)
    containerRef.current.appendChild(renderer.domElement)
    camera.position.z = 4

    const group = new THREE.Group()

    // Central hologram
    const hologramGeometry = new THREE.IcosahedronGeometry(0.8, 5)
    const hologramMaterial = new THREE.MeshPhongMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.6,
      wireframe: false,
    })
    const hologram = new THREE.Mesh(hologramGeometry, hologramMaterial)
    group.add(hologram)

    // Orbiting particles
    const particleCount = 50
    const particles = new THREE.Group()
    for (let i = 0; i < particleCount; i++) {
      const particleGeometry = new THREE.SphereGeometry(0.05, 8, 8)
      const particleMaterial = new THREE.MeshPhongMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
      })
      const particle = new THREE.Mesh(particleGeometry, particleMaterial)
      const angle = (i / particleCount) * Math.PI * 2
      const radius = 1.5 + Math.random() * 0.5
      particle.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, Math.random() - 0.5)
      particles.add(particle)
    }
    group.add(particles)

    scene.add(group)

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)
    const pointLight = new THREE.PointLight(0xffffff, 0.8)
    pointLight.position.set(5, 5, 5)
    scene.add(pointLight)

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      hologram.rotation.x += 0.003
      hologram.rotation.y += 0.005
      particles.rotation.z += 0.001
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (containerRef.current) {
        const width = window.innerWidth / 2
        camera.aspect = width / 400
        camera.updateProjectionMatrix()
        renderer.setSize(width, 400)
      }
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      cancelAnimationFrame(animationId)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <section className="min-h-screen bg-gradient-to-b from-black to-slate-900 flex items-center py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 3D Visualization */}
          <div ref={containerRef} className="h-96 rounded-lg overflow-hidden" />

          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Join the Revolution
              </h2>
              <p className="text-lg text-gray-300">
                HoloEdu AI is transforming education through holographic technology and AI-powered personalization.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-900 to-blue-900 p-6 rounded-lg border border-purple-500">
                <p className="text-sm text-gray-300 mb-2">Seed Funding Required</p>
                <p className="text-3xl font-bold text-cyan-400">$500,000</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800 p-4 rounded-lg">
                  <p className="text-sm text-gray-400">Market Size</p>
                  <p className="text-xl font-bold text-emerald-400">$500B+</p>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg">
                  <p className="text-sm text-gray-400">Launch Timeline</p>
                  <p className="text-xl font-bold text-amber-400">Q2 2026</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-gray-400">Key Deliverables</p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  iOS & Android mobile applications
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  Hologram projector hardware
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  AI-powered personalization engine
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  Comprehensive curriculum library
                </li>
              </ul>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
              Schedule Investment Discussion
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
