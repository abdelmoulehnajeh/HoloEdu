"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function ContentLayers() {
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

    const books = [
      {
        title: "Islamic\nEducation",
        color: 0x10b981,
        position: { x: -2, y: 1.2, z: 0 },
        rotation: { x: 0.3, y: 0.2, z: 0 },
      },
      {
        title: "Academic\nContent",
        color: 0x3b82f6,
        position: { x: -0.5, y: 0.6, z: 0.3 },
        rotation: { x: 0.2, y: -0.1, z: 0.1 },
      },
      {
        title: "Life\nSkills",
        color: 0xf59e0b,
        position: { x: 1, y: 0, z: 0.5 },
        rotation: { x: 0.1, y: 0.3, z: -0.1 },
      },
      {
        title: "Time\nManagement",
        color: 0xec4899,
        position: { x: 2.5, y: -0.8, z: 0.2 },
        rotation: { x: -0.2, y: 0.1, z: 0.2 },
      },
    ]

    books.forEach((book) => {
      // Book cover
      const bookGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.15)
      const bookMaterial = new THREE.MeshPhongMaterial({ color: book.color })
      const bookMesh = new THREE.Mesh(bookGeometry, bookMaterial)
      bookMesh.position.set(book.position.x, book.position.y, book.position.z)
      bookMesh.rotation.set(book.rotation.x, book.rotation.y, book.rotation.z)
      group.add(bookMesh)

      // Book spine detail
      const spineGeometry = new THREE.BoxGeometry(0.05, 0.8, 0.15)
      const spineMaterial = new THREE.MeshPhongMaterial({
        color: book.color,
        emissive: book.color,
        emissiveIntensity: 0.3,
      })
      const spineMesh = new THREE.Mesh(spineGeometry, spineMaterial)
      spineMesh.position.set(book.position.x - 0.3, book.position.y, book.position.z + 0.08)
      spineMesh.rotation.set(book.rotation.x, book.rotation.y, book.rotation.z)
      group.add(spineMesh)

      // Pages detail
      for (let i = 0; i < 3; i++) {
        const pageGeometry = new THREE.BoxGeometry(0.55, 0.75, 0.02)
        const pageMaterial = new THREE.MeshPhongMaterial({ color: 0xf5f5f5, transparent: true, opacity: 0.3 })
        const pageMesh = new THREE.Mesh(pageGeometry, pageMaterial)
        pageMesh.position.set(book.position.x, book.position.y, book.position.z - 0.05 + i * 0.02)
        pageMesh.rotation.set(book.rotation.x, book.rotation.y, book.rotation.z)
        group.add(pageMesh)
      }
    })

    const clockGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.1, 32)
    const clockMaterial = new THREE.MeshPhongMaterial({ color: 0xec4899, emissive: 0xec4899, emissiveIntensity: 0.2 })
    const clock = new THREE.Mesh(clockGeometry, clockMaterial)
    clock.position.set(0, -1.5, 0)
    group.add(clock)

    // Clock hands
    const hourHandGeometry = new THREE.BoxGeometry(0.08, 0.2, 0.05)
    const handMaterial = new THREE.MeshPhongMaterial({ color: 0xfbbf24 })
    const hourHand = new THREE.Mesh(hourHandGeometry, handMaterial)
    hourHand.position.set(0, -1.4, 0.1)
    group.add(hourHand)

    const minuteHandGeometry = new THREE.BoxGeometry(0.06, 0.3, 0.05)
    const minuteHand = new THREE.Mesh(minuteHandGeometry, handMaterial)
    minuteHand.position.set(0, -1.35, 0.1)
    group.add(minuteHand)

    scene.add(group)

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)
    const pointLight = new THREE.PointLight(0xffffff, 0.8)
    pointLight.position.set(5, 5, 5)
    scene.add(pointLight)

    let animationId: number
    let time = 0
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      time += 0.01

      // Rotate books gently
      group.rotation.x += 0.0005
      group.rotation.y += 0.001

      // Animate clock hands
      hourHand.rotation.z = time * 0.1
      minuteHand.rotation.z = time * 0.5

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
            <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Educational Content Layers
            </h2>
            <p className="text-lg text-gray-300">
              Comprehensive curriculum covering four integrated learning dimensions:
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 mt-2" />
                <div>
                  <p className="font-semibold text-emerald-400">Islamic Education</p>
                  <p className="text-sm text-gray-400">
                    Quranic memorization, prayer guidance, Prophet's biography, Islamic history
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-500 mt-2" />
                <div>
                  <p className="font-semibold text-blue-400">Academic Content</p>
                  <p className="text-sm text-gray-400">Math, Science, Language Arts, Social Studies with AI tutoring</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-amber-500 mt-2" />
                <div>
                  <p className="font-semibold text-amber-400">Life Skills</p>
                  <p className="text-sm text-gray-400">Emotional learning, conflict resolution, creativity, teamwork</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-pink-500 mt-2" />
                <div>
                  <p className="font-semibold text-pink-400">Time Management</p>
                  <p className="text-sm text-gray-400">
                    Visual scheduling, priority matrix, habit formation gamification
                  </p>
                </div>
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
