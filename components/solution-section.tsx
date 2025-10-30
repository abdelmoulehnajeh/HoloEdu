"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function SolutionSection() {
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
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)

    // Create rotating cube representing the platform
    const geometry = new THREE.BoxGeometry(2, 2, 2)
    const material = new THREE.MeshPhongMaterial({
      color: 0x667eea,
      emissive: 0x667eea,
      wireframe: false,
    })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    // Add edges
    const edges = new THREE.EdgesGeometry(geometry)
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x764ba2, linewidth: 2 }))
    cube.add(line)

    // Lighting
    const light1 = new THREE.PointLight(0x667eea, 1, 100)
    light1.position.set(5, 5, 5)
    scene.add(light1)

    const light2 = new THREE.PointLight(0x764ba2, 0.8, 100)
    light2.position.set(-5, -5, 5)
    scene.add(light2)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      cube.rotation.x += 0.005
      cube.rotation.y += 0.008
      cube.scale.z = 1 + Math.sin(Date.now() * 0.001) * 0.2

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
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          The Solution
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">
          HoloEdu AI Platform: One Platform, Infinite Possibilities
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20">
          <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 p-6 rounded-lg border border-blue-500/30">
            <h3 className="text-lg font-semibold text-blue-400 mb-3">All-in-One Platform</h3>
            <p className="text-gray-300">
              Mobile/web app integrated with compact hologram projector box (~$100-200 unit cost)
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-6 rounded-lg border border-purple-500/30">
            <h3 className="text-lg font-semibold text-purple-400 mb-3">Parent Setup</h3>
            <p className="text-gray-300">
              Scan parent's face to generate custom hologram avatar that "lives" in child's daily routine
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-900/20 to-indigo-900/20 p-6 rounded-lg border border-blue-500/30">
            <h3 className="text-lg font-semibold text-blue-400 mb-3">AI-Powered Scheduling</h3>
            <p className="text-gray-300">
              Intelligent time management for Quran sessions, prayers, and educational content
            </p>
          </div>
          <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 p-6 rounded-lg border border-indigo-500/30">
            <h3 className="text-lg font-semibold text-indigo-400 mb-3">Holistic Curriculum</h3>
            <p className="text-gray-300">School support, Quran teaching, and life skills via immersive holograms</p>
          </div>
        </div>
        <div className="mt-8 p-6 rounded-lg bg-gradient-to-r from-gray-100/10 to-gray-100/5 text-center border border-gray-700">
          <h3 className="text-xl text-cyan-300 font-semibold">HoloEdu turns every moment into mastery</h3>
        </div>
      </div>
    </section>
  )
}
