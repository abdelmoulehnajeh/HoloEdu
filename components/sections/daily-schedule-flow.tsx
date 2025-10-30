"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function DailyScheduleFlow() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 2 / 400, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth / 2, 400)
    containerRef.current.appendChild(renderer.domElement)
    camera.position.z = 6

    const group = new THREE.Group()

    // Create schedule flow visualization
    const scheduleItems = [
      { label: "Quran", color: 0x10b981, y: 1.5 },
      { label: "Documentary", color: 0x3b82f6, y: 0.5 },
      { label: "Homework", color: 0xf59e0b, y: -0.5 },
      { label: "Games", color: 0xec4899, y: -1.5 },
    ]

    scheduleItems.forEach((item, index) => {
      // Box for each activity
      const boxGeometry = new THREE.BoxGeometry(1.2, 0.6, 0.2)
      const boxMaterial = new THREE.MeshPhongMaterial({ color: item.color })
      const box = new THREE.Mesh(boxGeometry, boxMaterial)
      box.position.set(-1.5 + index * 1.2, item.y, 0)
      group.add(box)

      // Arrow to next item
      if (index < scheduleItems.length - 1) {
        const arrowGeometry = new THREE.ConeGeometry(0.2, 0.4, 8)
        const arrowMaterial = new THREE.MeshPhongMaterial({ color: 0x00d4ff })
        const arrow = new THREE.Mesh(arrowGeometry, arrowMaterial)
        arrow.position.set(-0.9 + index * 1.2, item.y - 0.5, 0)
        arrow.rotation.z = Math.PI / 2
        group.add(arrow)
      }
    })

    // Time labels
    const times = ["30-45 min", "20-30 min", "45-60 min", "30-45 min"]
    times.forEach((time, index) => {
      const canvas = document.createElement("canvas")
      canvas.width = 256
      canvas.height = 64
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.fillStyle = "#00d4ff"
        ctx.font = "24px Arial"
        ctx.textAlign = "center"
        ctx.fillText(time, 128, 40)
      }
      const texture = new THREE.CanvasTexture(canvas)
      const spriteMaterial = new THREE.SpriteMaterial({ map: texture })
      const sprite = new THREE.Sprite(spriteMaterial)
      sprite.scale.set(1, 0.3, 1)
      sprite.position.set(-1.5 + index * 1.2, scheduleItems[index].y + 0.6, 0)
      group.add(sprite)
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
      group.rotation.x += 0.001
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
            <h2 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Daily Schedule Flow
            </h2>
            <p className="text-lg text-gray-300">Automated post-school integration with optimized time allocation:</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 mt-2" />
                <div>
                  <p className="font-semibold text-green-400">Quranic Recitation (30-45 min)</p>
                  <p className="text-sm text-gray-400">Memorization with AI tajweed feedback</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-500 mt-2" />
                <div>
                  <p className="font-semibold text-blue-400">Documentary (20-30 min)</p>
                  <p className="text-sm text-gray-400">3D educational content viewing</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-amber-500 mt-2" />
                <div>
                  <p className="font-semibold text-amber-400">Homework Support (45-60 min)</p>
                  <p className="text-sm text-gray-400">AI tutoring with adaptive difficulty</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-pink-500 mt-2" />
                <div>
                  <p className="font-semibold text-pink-400">Games & Activities (30-45 min)</p>
                  <p className="text-sm text-gray-400">Interactive learning and skill development</p>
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
