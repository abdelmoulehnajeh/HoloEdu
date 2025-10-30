"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function MarketOpportunity() {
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

    // 3D bar chart representing market growth
    const markets = [
      { label: "Global EdTech", value: 200, color: 0x00ffff },
      { label: "MEA EdTech", value: 27, color: 0xff00ff },
      { label: "Saudi Arabia", value: 6.8, color: 0x00ff88 },
      { label: "Target Users", value: 500, color: 0xffff00 },
    ]

    const maxValue = 500
    const barWidth = 1.2
    const spacing = 2.5

    markets.forEach((market, index) => {
      const height = (market.value / maxValue) * 6
      const geometry = new THREE.BoxGeometry(barWidth, height, barWidth)
      const material = new THREE.MeshPhongMaterial({
        color: market.color,
        emissive: market.color,
        transparent: true,
        opacity: 0.7,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.x = (index - 1.5) * spacing
      mesh.position.y = height / 2 - 3
      scene.add(mesh)
    })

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

      scene.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.geometry instanceof THREE.BoxGeometry) {
          child.rotation.x += 0.005
          child.rotation.y += 0.008
        }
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
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              Market Opportunity
            </h2>
            <p className="text-xl text-gray-300 mb-6">Tapping into a Booming $200B+ EdTech Market</p>
            <ul className="space-y-4 text-lg text-gray-400">
              <li className="flex items-start">
                <span className="text-green-400 mr-3 text-2xl">📈</span>
                <span>
                  <strong>$200B global EdTech</strong> growing to $700B+ by 2035
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 text-2xl">📈</span>
                <span>
                  <strong>18-20% annual growth</strong> in EdTech sector
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 text-2xl">📈</span>
                <span>
                  <strong>$27B MEA EdTech</strong> by 2033 (from $11-12B)
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 text-2xl">📈</span>
                <span>
                  <strong>500M+ Muslim youth</strong> as target market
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
