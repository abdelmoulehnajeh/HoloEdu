"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function RoadmapSection() {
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

    // Create timeline visualization
    const milestones: THREE.Mesh[] = []
    const positions = [-3, -1, 1, 3]

    positions.forEach((x, i) => {
      const geometry = new THREE.BoxGeometry(0.6, 0.6, 0.6)
      const material = new THREE.MeshPhongMaterial({
        color: new THREE.Color().setHSL(i / positions.length, 0.8, 0.5),
        emissive: new THREE.Color().setHSL(i / positions.length, 0.8, 0.4),
      })
      const box = new THREE.Mesh(geometry, material)
      box.position.x = x
      scene.add(box)
      milestones.push(box)
    })

    // Connect with lines
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x667eea, transparent: true, opacity: 0.5 })
    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-3, 0, 0, 3, 0, 0]), 3))
    const line = new THREE.Line(lineGeometry, lineMaterial)
    scene.add(line)

    // Lighting
    scene.add(new THREE.PointLight(0xffffff, 1, 100))
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      milestones.forEach((milestone, i) => {
        milestone.rotation.x += 0.01
        milestone.rotation.y += 0.01
        milestone.position.y = Math.sin(Date.now() * 0.001 + i) * 0.5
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
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Roadmap & Milestones
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">From Idea to Impact: Our Path Forward</p>

        <div className="mt-20 space-y-6">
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
              <div className="bg-gradient-to-br from-indigo-500 to-purple-500 px-6 py-3 rounded-lg font-semibold text-white min-w-fit">
                {milestone.quarter}
              </div>
              <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 p-6 rounded-lg border border-indigo-500/30 flex-1">
                <h3 className="text-lg font-semibold text-indigo-400 mb-2">{milestone.title}</h3>
                <p className="text-gray-300">{milestone.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-8 rounded-lg border border-indigo-500/50 text-center">
          <h3 className="text-2xl font-bold text-indigo-400 mb-2">50K Users</h3>
          <p className="text-gray-300">Target by end of Year 1 with 80% Quran retention rate</p>
        </div>
      </div>
    </section>
  )
}
