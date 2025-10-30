"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function FeaturesSection() {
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

    // Create hexagonal feature nodes
    const features: THREE.Mesh[] = []
    const hexPositions = [
      [0, 0, 0],
      [3, 0, 0],
      [-3, 0, 0],
      [1.5, 2.6, 0],
      [-1.5, 2.6, 0],
      [1.5, -2.6, 0],
      [-1.5, -2.6, 0],
    ]

    hexPositions.forEach((pos, i) => {
      const geometry = new THREE.OctahedronGeometry(0.6, 2)
      const material = new THREE.MeshPhongMaterial({
        color: new THREE.Color().setHSL(i / hexPositions.length, 0.8, 0.5),
        emissive: new THREE.Color().setHSL(i / hexPositions.length, 0.8, 0.4),
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(...(pos as [number, number, number]))
      mesh.userData = { index: i }
      scene.add(mesh)
      features.push(mesh)
    })

    // Lighting
    scene.add(new THREE.PointLight(0xffffff, 1, 100))
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      features.forEach((feature, i) => {
        feature.rotation.x += 0.01
        feature.rotation.y += 0.01
        feature.position.z = Math.sin(Date.now() * 0.0005 + i) * 0.5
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
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          Key Features
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">Innovative Tools for Transformative Learning</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {[
            {
              icon: "🎭",
              title: "Personalized Avatars",
              desc: "Interactive hologram projections for relatable learning",
            },
            { icon: "⏰", title: "AI Time Controller", desc: "Automates daily routines and learning schedules" },
            { icon: "📖", title: "Quran Focus", desc: "Interactive tajweed corrections via AI voice analysis" },
            { icon: "🎓", title: "Academic Support", desc: "AI tutors for school subjects with progress tracking" },
            { icon: "👨‍👩‍👧", title: "Parental Controls", desc: "Real-time engagement and success metrics" },
            { icon: "📈", title: "Scalable Content", desc: "From preschool to university with peer learning" },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 p-6 rounded-lg border border-cyan-500/30 hover:border-cyan-400/60 transition-all"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">{feature.title}</h3>
              <p className="text-gray-300 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
