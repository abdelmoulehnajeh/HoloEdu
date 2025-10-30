"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function SuccessMetrics() {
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

    // KPI metrics
    const metrics = [
      { label: "Users", value: 10000, color: 0x3b82f6, angle: 0 },
      { label: "Retention", value: 70, color: 0x10b981, angle: Math.PI / 2 },
      { label: "Conversion", value: 60, color: 0xf59e0b, angle: Math.PI },
      { label: "Uptime", value: 99.9, color: 0xec4899, angle: (3 * Math.PI) / 2 },
    ]

    // Central target
    const targetGeometry = new THREE.SphereGeometry(0.3, 32, 32)
    const targetMaterial = new THREE.MeshPhongMaterial({
      color: 0xfbbf24,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.5,
    })
    const target = new THREE.Mesh(targetGeometry, targetMaterial)
    group.add(target)

    metrics.forEach((metric) => {
      // Metric sphere
      const sphereGeometry = new THREE.SphereGeometry(0.25, 16, 16)
      const sphereMaterial = new THREE.MeshPhongMaterial({ color: metric.color })
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
      sphere.position.set(Math.cos(metric.angle) * 2, Math.sin(metric.angle) * 2, 0)
      group.add(sphere)

      // Connection line
      const lineGeometry = new THREE.BufferGeometry()
      const linePositions = new Float32Array([0, 0, 0, Math.cos(metric.angle) * 2, Math.sin(metric.angle) * 2, 0])
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3))
      const lineMaterial = new THREE.LineBasicMaterial({ color: metric.color, transparent: true, opacity: 0.6 })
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
      target.rotation.x += 0.003
      target.rotation.y += 0.005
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
            <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
              Success Metrics & KPIs
            </h2>
            <p className="text-lg text-gray-300">Clear targets for Year 1 and beyond:</p>
            <div className="space-y-3">
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-400">User Acquisition</p>
                <p className="text-lg font-bold text-blue-400">10,000 registered users</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-emerald-500">
                <p className="text-sm text-gray-400">Retention Rate</p>
                <p className="text-lg font-bold text-emerald-400">70% MAU</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-amber-500">
                <p className="text-sm text-gray-400">Conversion Rate</p>
                <p className="text-lg font-bold text-amber-400">60% free-to-paid</p>
              </div>
              <div className="bg-slate-800 p-3 rounded-lg border-l-4 border-pink-500">
                <p className="text-sm text-gray-400">Platform Uptime</p>
                <p className="text-lg font-bold text-pink-400">99.9% availability</p>
              </div>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Revenue Targets</p>
              <p className="text-gray-300">MRR: $50K | CAC: &lt;$30 | LTV: &gt;$500 | Break-even: Month 18</p>
            </div>
          </div>

          {/* 3D Visualization */}
          <div ref={containerRef} className="h-96 rounded-lg overflow-hidden order-1 lg:order-2" />
        </div>
      </div>
    </section>
  )
}
