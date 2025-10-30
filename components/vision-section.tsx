"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function VisionSection() {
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
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)

    // Create interconnected nodes
    const nodes: THREE.Mesh[] = []
    const nodePositions = [
      [0, 0, 0],
      [-2, 2, 0],
      [2, 2, 0],
      [-2, -2, 0],
      [2, -2, 0],
    ]

    nodePositions.forEach((pos) => {
      const geometry = new THREE.SphereGeometry(0.4, 32, 32)
      const material = new THREE.MeshPhongMaterial({
        color: 0x28a745,
        emissive: 0x28a745,
      })
      const sphere = new THREE.Mesh(geometry, material)
      sphere.position.set(...(pos as [number, number, number]))
      scene.add(sphere)
      nodes.push(sphere)
    })

    // Draw connections
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x28a745, transparent: true, opacity: 0.3 })
    for (let i = 1; i < nodePositions.length; i++) {
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(new Float32Array([...nodePositions[0], ...nodePositions[i]]), 3),
      )
      const line = new THREE.Line(geometry, lineMaterial)
      scene.add(line)
    }

    // Lighting
    const light = new THREE.PointLight(0x28a745, 1, 100)
    light.position.set(5, 5, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0xffffff, 0.3))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      nodes.forEach((node, i) => {
        node.rotation.x += 0.005
        node.rotation.y += 0.005
        if (i > 0) {
          node.position.z = Math.sin(Date.now() * 0.001 + i) * 0.5
        }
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
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
          Our Vision
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">
          Creating a Super Generation: Committed, Successful, Educated
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20">
          <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 p-6 rounded-lg border border-green-500/30">
            <h3 className="text-lg font-semibold text-green-400 mb-3">🎯 Mission</h3>
            <p className="text-gray-300">
              Use AI and holograms to deliver personalized, immersive education that blends academics, Islamic
              teachings, and life skills
            </p>
          </div>
          <div className="bg-gradient-to-br from-emerald-900/20 to-green-900/20 p-6 rounded-lg border border-emerald-500/30">
            <h3 className="text-lg font-semibold text-emerald-400 mb-3">🚀 Core Goal</h3>
            <p className="text-gray-300">
              Produce "extraordinary" individuals—intellectually sharp, spiritually grounded, and time-efficient
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-900/20 to-teal-900/20 p-6 rounded-lg border border-green-500/30">
            <h3 className="text-lg font-semibold text-green-400 mb-3">💡 Unique Angle</h3>
            <p className="text-gray-300">
              Parents scan child's face via app to create a personalized hologram avatar, making learning interactive
              and familial
            </p>
          </div>
          <div className="bg-gradient-to-br from-teal-900/20 to-emerald-900/20 p-6 rounded-lg border border-teal-500/30">
            <h3 className="text-lg font-semibold text-teal-400 mb-3">⭐ Result</h3>
            <p className="text-gray-300">
              Kids from 4 to university level become leaders, innovators, and faithful contributors to society
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
