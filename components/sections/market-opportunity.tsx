"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function MarketOpportunity() {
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

    // Market bars
    const markets = [
      { label: "Global EdTech", value: 200, color: 0x3b82f6 },
      { label: "Islamic EdTech", value: 27, color: 0x10b981 },
      { label: "Muslim Youth", value: 500, color: 0xf59e0b },
    ]

    markets.forEach((market, index) => {
      const height = market.value / 100
      const barGeometry = new THREE.BoxGeometry(0.6, height, 0.6)
      const barMaterial = new THREE.MeshPhongMaterial({ color: market.color })
      const bar = new THREE.Mesh(barGeometry, barMaterial)
      bar.position.set(-1.5 + index * 1.5, height / 2 - 1, 0)
      group.add(bar)

      // Value label
      const canvas = document.createElement("canvas")
      canvas.width = 256
      canvas.height = 128
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.fillStyle = "#ffffff"
        ctx.font = "bold 32px Arial"
        ctx.textAlign = "center"
        ctx.fillText(`$${market.value}B`, 128, 50)
        ctx.font = "16px Arial"
        ctx.fillText(market.label, 128, 90)
      }
      const texture = new THREE.CanvasTexture(canvas)
      const spriteMaterial = new THREE.SpriteMaterial({ map: texture })
      const sprite = new THREE.Sprite(spriteMaterial)
      sprite.scale.set(1.2, 0.6, 1)
      sprite.position.set(-1.5 + index * 1.5, height + 0.5, 0)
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
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Market Opportunity
            </h2>
            <p className="text-lg text-gray-300">Massive addressable market with strong growth potential:</p>
            <div className="space-y-4">
              <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-400">Global EdTech Market</p>
                <p className="text-2xl font-bold text-blue-400">$200 Billion</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-emerald-500">
                <p className="text-sm text-gray-400">Islamic EdTech Segment</p>
                <p className="text-2xl font-bold text-emerald-400">$27 Billion</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-amber-500">
                <p className="text-sm text-gray-400">Muslim Youth Population</p>
                <p className="text-2xl font-bold text-amber-400">500+ Million</p>
              </div>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Target Markets</p>
              <p className="text-gray-300">Saudi Arabia, UAE, Egypt, Turkey, North Africa, and South Asia</p>
            </div>
          </div>

          {/* 3D Visualization */}
          <div ref={containerRef} className="h-96 rounded-lg overflow-hidden order-1 lg:order-2" />
        </div>
      </div>
    </section>
  )
}
