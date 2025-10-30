"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function TeamAndResources() {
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

    // Team departments
    const departments = [
      { label: "Technical", color: 0x3b82f6, count: 9, angle: 0 },
      { label: "Content", color: 0x10b981, count: 6, angle: Math.PI / 2 },
      { label: "Business", color: 0xf59e0b, count: 4, angle: Math.PI },
      { label: "Operations", color: 0xec4899, count: 3, angle: (3 * Math.PI) / 2 },
    ]

    // Central team hub
    const hubGeometry = new THREE.SphereGeometry(0.4, 32, 32)
    const hubMaterial = new THREE.MeshPhongMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.5,
    })
    const hub = new THREE.Mesh(hubGeometry, hubMaterial)
    group.add(hub)

    departments.forEach((dept) => {
      // Department sphere
      const sphereGeometry = new THREE.SphereGeometry(0.3, 16, 16)
      const sphereMaterial = new THREE.MeshPhongMaterial({ color: dept.color })
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
      sphere.position.set(Math.cos(dept.angle) * 2, Math.sin(dept.angle) * 2, 0)
      group.add(sphere)

      // Team members (smaller spheres)
      for (let i = 0; i < dept.count; i++) {
        const memberGeometry = new THREE.SphereGeometry(0.08, 8, 8)
        const memberMaterial = new THREE.MeshPhongMaterial({ color: dept.color, transparent: true, opacity: 0.7 })
        const member = new THREE.Mesh(memberGeometry, memberMaterial)
        const angle = (i / dept.count) * Math.PI * 2
        member.position.set(
          Math.cos(dept.angle) * 2 + Math.cos(angle) * 0.5,
          Math.sin(dept.angle) * 2 + Math.sin(angle) * 0.5,
          0,
        )
        group.add(member)
      }

      // Connection line
      const lineGeometry = new THREE.BufferGeometry()
      const linePositions = new Float32Array([0, 0, 0, Math.cos(dept.angle) * 2, Math.sin(dept.angle) * 2, 0])
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3))
      const lineMaterial = new THREE.LineBasicMaterial({ color: dept.color, transparent: true, opacity: 0.5 })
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
    <section className="min-h-screen bg-gradient-to-b from-black to-slate-900 flex items-center py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 3D Visualization */}
          <div ref={containerRef} className="h-96 rounded-lg overflow-hidden" />

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Team & Resources
            </h2>
            <p className="text-lg text-gray-300">22-25 person team across four departments:</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-500 mt-2" />
                <div>
                  <p className="font-semibold text-blue-400">Technical Team (9)</p>
                  <p className="text-sm text-gray-400">Developers, AI/ML engineers, DevOps, QA</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 mt-2" />
                <div>
                  <p className="font-semibold text-emerald-400">Content Team (6)</p>
                  <p className="text-sm text-gray-400">Curriculum designers, animators, voice actors</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-amber-500 mt-2" />
                <div>
                  <p className="font-semibold text-amber-400">Business Team (4)</p>
                  <p className="text-sm text-gray-400">Product, business development, marketing</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-pink-500 mt-2" />
                <div>
                  <p className="font-semibold text-pink-400">Operations (3)</p>
                  <p className="text-sm text-gray-400">Project management, administration</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-cyan-500">
              <p className="text-sm text-gray-400 mb-2">Budget Allocation</p>
              <p className="text-gray-300">$500K seed funding | 6-month runway | Break-even by Month 18</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
