"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function ProblemVisualization() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 8

    // Create problem indicators - floating distressed elements
    const problems = [
      { label: "7+ Hours Screen Time", color: 0xff0000, pos: [-3, 2, 0] },
      { label: "80% Non-Educational", color: 0xff3300, pos: [3, 2, 0] },
      { label: "Fragmented Learning", color: 0xff6600, pos: [-3, -2, 0] },
      { label: "Cultural Gaps", color: 0xff9900, pos: [3, -2, 0] },
    ]

    const problemMeshes: THREE.Mesh[] = []

    problems.forEach((problem, index) => {
      const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5)
      const material = new THREE.MeshPhongMaterial({
        color: problem.color,
        emissive: problem.color,
        wireframe: true,
        transparent: true,
        opacity: 0.6,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(...(problem.pos as [number, number, number]))
      scene.add(mesh)
      problemMeshes.push(mesh)
    })

    // Central warning sphere
    const warningGeometry = new THREE.SphereGeometry(1, 32, 32)
    const warningMaterial = new THREE.MeshPhongMaterial({
      color: 0xff0000,
      emissive: 0xff0000,
      transparent: true,
      opacity: 0.3,
    })
    const warningSphere = new THREE.Mesh(warningGeometry, warningMaterial)
    scene.add(warningSphere)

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

      // Pulsing warning sphere
      warningSphere.scale.x = 1 + Math.sin(time * 2) * 0.2
      warningSphere.scale.y = 1 + Math.sin(time * 2) * 0.2
      warningSphere.scale.z = 1 + Math.sin(time * 2) * 0.2

      // Rotating problem boxes
      problemMeshes.forEach((mesh, index) => {
        mesh.rotation.x += 0.01
        mesh.rotation.y += 0.015
        mesh.position.y += Math.sin(time + index) * 0.02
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

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
              The Problem
            </h2>
            <p className="text-xl text-gray-300 mb-6">Today's children are overwhelmed and undirected</p>
            <ul className="space-y-4 text-lg text-gray-400">
              <li className="flex items-start">
                <span className="text-red-400 mr-3 text-2xl">•</span>
                <span>
                  <strong>7+ hours daily</strong> on screens with only 20% educational content
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-red-400 mr-3 text-2xl">•</span>
                <span>
                  <strong>Fragmented education:</strong> School, homework, and extracurriculars lack integration
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-red-400 mr-3 text-2xl">•</span>
                <span>
                  <strong>Cultural gaps:</strong> Quran memorization and Islamic values are sidelined
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-red-400 mr-3 text-2xl">•</span>
                <span>
                  <strong>40% dropout rate</strong> from Quran programs
                </span>
              </li>
            </ul>
          </div>
          <div className="h-96" />
        </div>
      </div>
    </section>
  )
}
