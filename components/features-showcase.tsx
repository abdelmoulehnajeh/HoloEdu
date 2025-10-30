"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function FeaturesShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 10

    // Feature hexagons arranged in 3D space
    const features = [
      { label: "Hologram Avatars", color: 0x00ffff, pos: [-3, 3, 0] },
      { label: "AI Time Control", color: 0xff00ff, pos: [3, 3, 0] },
      { label: "Quran Focus", color: 0xffff00, pos: [-3, 0, 0] },
      { label: "Academic Support", color: 0x00ff88, pos: [3, 0, 0] },
      { label: "Parental Controls", color: 0xff6600, pos: [-3, -3, 0] },
      { label: "Scalable Content", color: 0x00ffff, pos: [3, -3, 0] },
    ]

    const featureMeshes: THREE.Mesh[] = []

    features.forEach((feature) => {
      const geometry = new THREE.CylinderGeometry(0.8, 0.8, 0.2, 6)
      const material = new THREE.MeshPhongMaterial({
        color: feature.color,
        emissive: feature.color,
        transparent: true,
        opacity: 0.7,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(...(feature.pos as [number, number, number]))
      scene.add(mesh)
      featureMeshes.push(mesh)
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

      featureMeshes.forEach((mesh, index) => {
        mesh.rotation.z += 0.02
        mesh.position.z = Math.sin(time + index * 0.5) * 0.5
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
        <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Key Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Personalized Holograms", desc: "Child's face scanned for interactive projections" },
            { title: "AI Time Controller", desc: "Automates daily routines with intelligent scheduling" },
            { title: "Quran & Islamic", desc: "Interactive recitation with AI tajweed corrections" },
            { title: "Academic Support", desc: "AI tutors for school subjects with adaptive quizzes" },
            { title: "Parental Controls", desc: "Real-time engagement and success metrics" },
            { title: "Scalable Content", desc: "From preschool to university with community features" },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-6 border border-cyan-400/30 rounded-lg bg-cyan-400/5 hover:bg-cyan-400/10 transition"
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
