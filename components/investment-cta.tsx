"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function InvestmentCTA() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 5

    // Central investment sphere
    const geometry = new THREE.SphereGeometry(2, 32, 32)
    const material = new THREE.MeshPhongMaterial({
      color: 0x00ff88,
      emissive: 0x00ff88,
      transparent: true,
      opacity: 0.7,
    })
    const sphere = new THREE.Mesh(geometry, material)
    scene.add(sphere)

    // Orbiting particles representing investment
    const particleCount = 50
    const particles: THREE.Mesh[] = []

    for (let i = 0; i < particleCount; i++) {
      const pGeometry = new THREE.SphereGeometry(0.1, 8, 8)
      const pMaterial = new THREE.MeshPhongMaterial({
        color: 0xffff00,
        emissive: 0xffff00,
      })
      const particle = new THREE.Mesh(pGeometry, pMaterial)
      const angle = (i / particleCount) * Math.PI * 2
      const radius = 3
      particle.position.x = Math.cos(angle) * radius
      particle.position.y = Math.sin(angle) * radius
      scene.add(particle)
      particles.push(particle)
    }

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

      sphere.rotation.x += 0.003
      sphere.rotation.y += 0.005

      particles.forEach((particle, index) => {
        const angle = time + (index / particleCount) * Math.PI * 2
        const radius = 3
        particle.position.x = Math.cos(angle) * radius
        particle.position.y = Math.sin(angle) * radius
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

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
          The Ask
        </h2>

        <div className="mb-12 p-8 border-2 border-green-400 rounded-lg bg-green-400/10">
          <h3 className="text-4xl font-bold text-green-400 mb-4">$500K Seed Funding</h3>
          <p className="text-xl text-gray-300">For MVP build, AI development, and initial marketing</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { percent: "40%", label: "Tech Development", desc: "AI models, app, infrastructure" },
            { percent: "30%", label: "Hardware", desc: "Hologram projector development" },
            { percent: "20%", label: "Marketing", desc: "User acquisition and branding" },
            { percent: "10%", label: "Operations", desc: "Team and infrastructure" },
          ].map((item, i) => (
            <div key={i} className="p-6 border border-green-400/30 rounded-lg bg-green-400/5">
              <div className="text-3xl font-bold text-green-400 mb-2">{item.percent}</div>
              <h4 className="font-bold text-gray-300 mb-1">{item.label}</h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-8 border-2 border-yellow-400 rounded-lg bg-yellow-400/10">
          <h3 className="text-2xl font-bold text-yellow-400 mb-3">ROI Potential</h3>
          <p className="text-2xl text-gray-300">
            Projected <strong className="text-green-400">10x return in 3-5 years</strong> amid EdTech boom
          </p>
        </div>

        <div className="mt-12 p-8 border-2 border-cyan-400 rounded-lg bg-cyan-400/10">
          <h3 className="text-3xl font-bold text-cyan-400 mb-3">Thank You!</h3>
          <p className="text-xl text-gray-300 mb-4">Let's Build the Future Together</p>
          <p className="text-lg text-gray-400">Contact: +21621021867</p>
          <p className="text-lg text-gray-400 mt-4">HoloEdu AI — AI + Holograms for an Unbeatable Generation</p>
        </div>
      </div>
    </section>
  )
}
