"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function HologramIntro() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 5

    // Create hologram sphere with wireframe
    const geometry = new THREE.IcosahedronGeometry(2, 4)
    const material = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      emissive: 0x0088ff,
      wireframe: false,
      transparent: true,
      opacity: 0.7,
    })
    const sphere = new THREE.Mesh(geometry, material)
    scene.add(sphere)

    // Wireframe overlay
    const wireframeGeometry = new THREE.IcosahedronGeometry(2.05, 4)
    const wireframeMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    })
    const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial)
    scene.add(wireframe)

    // Rotating rings
    const ringGeometry = new THREE.TorusGeometry(2.5, 0.1, 16, 100)
    const ringMaterial = new THREE.MeshPhongMaterial({
      color: 0xff00ff,
      emissive: 0xff0088,
      transparent: true,
      opacity: 0.6,
    })
    const ring1 = new THREE.Mesh(ringGeometry, ringMaterial)
    ring1.rotation.x = Math.PI / 4
    scene.add(ring1)

    const ring2 = new THREE.Mesh(ringGeometry, ringMaterial)
    ring2.rotation.y = Math.PI / 3
    scene.add(ring2)

    // Lighting
    const light = new THREE.PointLight(0xffffff, 1)
    light.position.set(5, 5, 5)
    scene.add(light)

    const ambientLight = new THREE.AmbientLight(0x404040)
    scene.add(ambientLight)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      sphere.rotation.x += 0.003
      sphere.rotation.y += 0.005
      wireframe.rotation.x -= 0.002
      wireframe.rotation.y -= 0.004
      ring1.rotation.z += 0.002
      ring2.rotation.x += 0.003

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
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
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <div ref={containerRef} className="absolute inset-0" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
          HoloEdu AI
        </h1>
        <h2 className="text-2xl md:text-3xl font-light mb-8 text-gray-300">
          Building an Extraordinary Generation with AI and Holograms
        </h2>
        <p className="text-lg md:text-xl text-gray-400 mb-6">
          A Revolutionary Platform for Holistic Education from Age 4 to University
        </p>
        <div className="inline-block px-8 py-4 border-2 border-cyan-400 rounded-lg backdrop-blur-sm bg-cyan-400/10">
          <p className="text-xl italic text-cyan-300">
            "From Screen Time to Supreme Minds: Educate, Inspire, Transform."
          </p>
        </div>
      </div>
    </section>
  )
}
