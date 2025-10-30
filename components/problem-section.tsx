"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function ProblemSection() {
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

    // Create floating problem indicators
    const problems = [
      { label: "7+ Hours", color: 0xff6b6b, position: [-3, 2, 0] },
      { label: "20% Educational", color: 0xffa500, position: [3, 2, 0] },
      { label: "250M Out of School", color: 0xff1744, position: [-3, -2, 0] },
      { label: "40% Dropout", color: 0xd32f2f, position: [3, -2, 0] },
    ]

    const spheres: THREE.Mesh[] = []
    problems.forEach((problem, index) => {
      const geometry = new THREE.SphereGeometry(0.8, 32, 32)
      const material = new THREE.MeshPhongMaterial({
        color: problem.color,
        emissive: problem.color,
        shininess: 100,
      })
      const sphere = new THREE.Mesh(geometry, material)
      sphere.position.set(...(problem.position as [number, number, number]))
      sphere.userData = { index, offset: Math.random() * Math.PI * 2 }
      scene.add(sphere)
      spheres.push(sphere)
    })

    // Lighting
    const light = new THREE.PointLight(0xffffff, 1, 100)
    light.position.set(5, 5, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      spheres.forEach((sphere) => {
        sphere.rotation.x += 0.01
        sphere.rotation.y += 0.01
        sphere.position.y += Math.sin(Date.now() * 0.001 + sphere.userData.offset) * 0.01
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
        <h2 className="text-5xl font-bold mb-4 text-center bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
          The Problem
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">Today's Children Are Overwhelmed and Undirected</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20">
          <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 p-6 rounded-lg border border-red-500/30">
            <h3 className="text-lg font-semibold text-red-400 mb-3">Fragmented Education</h3>
            <p className="text-gray-300">
              School, homework, and extracurriculars lack integration, leading to poor time management and burnout
            </p>
          </div>
          <div className="bg-gradient-to-br from-orange-900/20 to-red-900/20 p-6 rounded-lg border border-orange-500/30">
            <h3 className="text-lg font-semibold text-orange-400 mb-3">Digital Distractions</h3>
            <p className="text-gray-300">Kids spend most screen time on non-educational content</p>
          </div>
          <div className="bg-gradient-to-br from-red-900/20 to-pink-900/20 p-6 rounded-lg border border-red-500/30 md:col-span-2">
            <h3 className="text-lg font-semibold text-red-400 mb-3">Cultural & Spiritual Gaps</h3>
            <p className="text-gray-300">
              Quran memorization, prayer routines, and Islamic history are often sidelined
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
