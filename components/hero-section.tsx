"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene
    scene.background = new THREE.Color(0x0a0a0a)

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    rendererRef.current = renderer
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)

    // Create hologram-like sphere
    const geometry = new THREE.IcosahedronGeometry(2, 4)
    const material = new THREE.MeshPhongMaterial({
      color: 0x667eea,
      emissive: 0x667eea,
      wireframe: false,
      shininess: 100,
    })
    const sphere = new THREE.Mesh(geometry, material)
    scene.add(sphere)

    // Add wireframe overlay
    const wireframeGeometry = new THREE.IcosahedronGeometry(2.05, 4)
    const wireframeMaterial = new THREE.MeshPhongMaterial({
      color: 0x764ba2,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    })
    const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial)
    scene.add(wireframe)

    // Lighting
    const light1 = new THREE.PointLight(0x667eea, 1, 100)
    light1.position.set(5, 5, 5)
    scene.add(light1)

    const light2 = new THREE.PointLight(0x764ba2, 0.8, 100)
    light2.position.set(-5, -5, 5)
    scene.add(light2)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
    scene.add(ambientLight)

    // Animation loop
    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      sphere.rotation.x += 0.001
      sphere.rotation.y += 0.002
      wireframe.rotation.x -= 0.0005
      wireframe.rotation.y -= 0.001

      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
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
      geometry.dispose()
      material.dispose()
      wireframeGeometry.dispose()
      wireframeMaterial.dispose()
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <div ref={containerRef} className="absolute inset-0" />

      <div className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
          HoloEdu AI
        </h1>
        <h2 className="text-2xl md:text-3xl font-light mb-4 text-gray-300">Building an Extraordinary Generation</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          AI + Holograms for Holistic Education from Age 4 to University
        </p>
        <div className="mt-8 text-sm text-purple-400 italic">"From Screen Time to Supreme Minds"</div>
      </div>
    </section>
  )
}
