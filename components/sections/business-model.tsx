"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function BusinessModel() {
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

    // Revenue streams flowing to center
    const streams = [
      { label: "Free Tier", color: 0x6366f1, angle: 0 },
      { label: "Premium", color: 0x3b82f6, angle: Math.PI / 2 },
      { label: "Family Plan", color: 0x10b981, angle: Math.PI },
      { label: "Hardware", color: 0xf59e0b, angle: (3 * Math.PI) / 2 },
    ]

    // Central collector
    const collectorGeometry = new THREE.SphereGeometry(0.4, 32, 32)
    const collectorMaterial = new THREE.MeshPhongMaterial({
      color: 0xec4899,
      emissive: 0xec4899,
      emissiveIntensity: 0.5,
    })
    const collector = new THREE.Mesh(collectorGeometry, collectorMaterial)
    group.add(collector)

    streams.forEach((stream) => {
      // Revenue source sphere
      const sphereGeometry = new THREE.SphereGeometry(0.25, 16, 16)
      const sphereMaterial = new THREE.MeshPhongMaterial({ color: stream.color })
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
      sphere.position.set(Math.cos(stream.angle) * 2, Math.sin(stream.angle) * 2, 0)
      group.add(sphere)

      // Flow line
      const lineGeometry = new THREE.BufferGeometry()
      const linePositions = new Float32Array([Math.cos(stream.angle) * 2, Math.sin(stream.angle) * 2, 0, 0, 0, 0])
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3))
      const lineMaterial = new THREE.LineBasicMaterial({ color: stream.color, transparent: true, opacity: 0.6 })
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
      collector.rotation.x += 0.003
      collector.rotation.y += 0.005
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
            <h2 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Business Model
            </h2>
            <p className="text-lg text-gray-300">Diversified revenue streams with scalable subscription model:</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-indigo-500 mt-2" />
                <div>
                  <p className="font-semibold text-indigo-400">Free Tier</p>
                  <p className="text-sm text-gray-400">14-day trial with limited features</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-500 mt-2" />
                <div>
                  <p className="font-semibold text-blue-400">Premium Individual</p>
                  <p className="text-sm text-gray-400">$5-10/month per child</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 mt-2" />
                <div>
                  <p className="font-semibold text-emerald-400">Premium Family</p>
                  <p className="text-sm text-gray-400">$25-35/month for 3+ children</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-amber-500 mt-2" />
                <div>
                  <p className="font-semibold text-amber-400">Hardware Sales</p>
                  <p className="text-sm text-gray-400">$150-250 per projector unit</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-pink-500">
              <p className="text-sm text-gray-400 mb-2">Year 1 Targets</p>
              <p className="text-gray-300">MRR: $50,000 | CAC: &lt;$30 | LTV: &gt;$500</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
