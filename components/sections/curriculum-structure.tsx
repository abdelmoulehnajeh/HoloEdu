"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function CurriculumStructure() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 2 / 400, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth / 2, 400)
    containerRef.current.appendChild(renderer.domElement)
    camera.position.z = 5

    const group = new THREE.Group()

    // Curriculum components
    const components = [
      { label: "Quranic\nMemorization", color: 0x10b981, x: -1.5, y: 1 },
      { label: "Prayer\nGuidance", color: 0x3b82f6, x: 0, y: 1.5 },
      { label: "Islamic\nHistory", color: 0xf59e0b, x: 1.5, y: 1 },
      { label: "Academic\nSubjects", color: 0xec4899, x: -1.5, y: -1 },
      { label: "Life\nSkills", color: 0x06b6d4, x: 0, y: -1.5 },
      { label: "Time\nManagement", color: 0xfbbf24, x: 1.5, y: -1 },
    ]

    components.forEach((comp) => {
      const boxGeometry = new THREE.BoxGeometry(0.7, 0.7, 0.2)
      const boxMaterial = new THREE.MeshPhongMaterial({ color: comp.color })
      const box = new THREE.Mesh(boxGeometry, boxMaterial)
      box.position.set(comp.x, comp.y, 0)
      group.add(box)
    })

    // Central hub
    const hubGeometry = new THREE.SphereGeometry(0.3, 16, 16)
    const hubMaterial = new THREE.MeshPhongMaterial({
      color: 0xfbbf24,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.5,
    })
    const hub = new THREE.Mesh(hubGeometry, hubMaterial)
    group.add(hub)

    // Connection lines
    components.forEach((comp) => {
      const lineGeometry = new THREE.BufferGeometry()
      const linePositions = new Float32Array([0, 0, 0, comp.x, comp.y, 0])
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3))
      const lineMaterial = new THREE.LineBasicMaterial({ color: comp.color, transparent: true, opacity: 0.5 })
      const line = new THREE.Line(lineGeometry, lineMaterial)
      group.add(line)
    })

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
      hub.rotation.x += 0.003
      hub.rotation.y += 0.005
      group.rotation.z += 0.0005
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
    <section className="min-h-screen bg-gradient-to-b from-slate-900 to-black flex items-center py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
              Comprehensive Curriculum
            </h2>
            <p className="text-lg text-gray-300">Six integrated curriculum components for holistic development:</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-emerald-500">
                <p className="text-sm font-semibold text-emerald-400">Quranic Memorization</p>
                <p className="text-xs text-gray-400">30 Juz with AI tajweed feedback</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm font-semibold text-blue-400">Prayer Guidance</p>
                <p className="text-xs text-gray-400">Daily salah procedures</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-amber-500">
                <p className="text-sm font-semibold text-amber-400">Islamic History</p>
                <p className="text-xs text-gray-400">50+ animated episodes</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-pink-500">
                <p className="text-sm font-semibold text-pink-400">Academic Subjects</p>
                <p className="text-xs text-gray-400">K-12 multilingual content</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-cyan-500">
                <p className="text-sm font-semibold text-cyan-400">Life Skills</p>
                <p className="text-xs text-gray-400">Emotional & social learning</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-amber-400">
                <p className="text-sm font-semibold text-amber-400">Time Management</p>
                <p className="text-xs text-gray-400">Scheduling & habit formation</p>
              </div>
            </div>
          </div>

          {/* 3D Visualization */}
          <div ref={containerRef} className="h-96 rounded-lg overflow-hidden order-1 lg:order-2" />
        </div>
      </div>
    </section>
  )
}
