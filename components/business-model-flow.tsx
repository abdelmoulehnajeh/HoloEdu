"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function BusinessModelFlow() {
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

    // Revenue streams as flowing particles
    const streams = [
      { label: "Freemium", color: 0x00ffff, x: -4 },
      { label: "Hardware", color: 0xff00ff, x: -1.3 },
      { label: "Partnerships", color: 0x00ff88, x: 1.3 },
      { label: "Upsell", color: 0xffff00, x: 4 },
    ]

    const streamMeshes: THREE.Mesh[] = []

    streams.forEach((stream) => {
      const geometry = new THREE.SphereGeometry(0.5, 32, 32)
      const material = new THREE.MeshPhongMaterial({
        color: stream.color,
        emissive: stream.color,
        transparent: true,
        opacity: 0.8,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.x = stream.x
      mesh.position.y = 2
      scene.add(mesh)
      streamMeshes.push(mesh)
    })

    // Central collection point
    const collectorGeometry = new THREE.SphereGeometry(1, 32, 32)
    const collectorMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ff88,
      emissive: 0x00ff88,
      transparent: true,
      opacity: 0.6,
    })
    const collector = new THREE.Mesh(collectorGeometry, collectorMaterial)
    collector.position.y = -2
    scene.add(collector)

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

      streamMeshes.forEach((mesh, index) => {
        mesh.position.y = 2 + Math.sin(time + index * 0.5) * 0.5
        mesh.rotation.x += 0.01
        mesh.rotation.y += 0.015
      })

      collector.rotation.x += 0.005
      collector.rotation.y += 0.008
      collector.scale.x = 1 + Math.sin(time) * 0.1
      collector.scale.y = 1 + Math.sin(time) * 0.1
      collector.scale.z = 1 + Math.sin(time) * 0.1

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
        <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          Business Model & Monetization
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: "Freemium", desc: "$5-10/month per child", icon: "💎" },
            { title: "Hardware", desc: "$150-250/unit", icon: "📦" },
            { title: "Partnerships", desc: "School/mosque licensing", icon: "🤝" },
            { title: "Upsell", desc: "Advanced modules", icon: "📊" },
          ].map((model, i) => (
            <div
              key={i}
              className="p-6 border border-yellow-400/30 rounded-lg bg-yellow-400/5 hover:bg-yellow-400/10 transition text-center"
            >
              <div className="text-4xl mb-3">{model.icon}</div>
              <h3 className="text-lg font-bold text-yellow-400 mb-2">{model.title}</h3>
              <p className="text-gray-400">{model.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="p-6 border border-green-400/30 rounded-lg bg-green-400/5">
            <h3 className="text-2xl font-bold text-green-400 mb-3">Year 1</h3>
            <p className="text-xl text-gray-300">
              10K users → <strong>$1M revenue</strong>
            </p>
          </div>
          <div className="p-6 border border-green-400/30 rounded-lg bg-green-400/5">
            <h3 className="text-2xl font-bold text-green-400 mb-3">Year 3</h3>
            <p className="text-xl text-gray-300">
              1M users via <strong>viral referrals</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
