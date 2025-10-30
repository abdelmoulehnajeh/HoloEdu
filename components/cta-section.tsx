"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function CTASection() {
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

    // Create final hologram sphere
    const geometry = new THREE.IcosahedronGeometry(2, 5)
    const material = new THREE.MeshPhongMaterial({
      color: 0x28a745,
      emissive: 0x28a745,
      wireframe: false,
    })
    const sphere = new THREE.Mesh(geometry, material)
    scene.add(sphere)

    // Wireframe overlay
    const wireframeGeometry = new THREE.IcosahedronGeometry(2.1, 5)
    const wireframeMaterial = new THREE.MeshPhongMaterial({
      color: 0x20c997,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    })
    const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial)
    scene.add(wireframe)

    // Lighting
    const light1 = new THREE.PointLight(0x28a745, 1, 100)
    light1.position.set(5, 5, 5)
    scene.add(light1)

    const light2 = new THREE.PointLight(0x20c997, 0.8, 100)
    light2.position.set(-5, -5, 5)
    scene.add(light2)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      sphere.rotation.x += 0.002
      sphere.rotation.y += 0.003
      wireframe.rotation.x -= 0.001
      wireframe.rotation.y -= 0.0015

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
    <section className="relative w-full min-h-screen bg-black py-20 flex items-center justify-center">
      <div ref={containerRef} className="absolute inset-0" />

      <div className="relative z-10 text-center px-4 max-w-2xl">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
          Thank You!
        </h2>
        <p className="text-2xl text-gray-300 mb-8">Let's Build the Future Together</p>

        <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-8 rounded-lg border border-green-500/50 mb-8">
          <h3 className="text-2xl font-semibold text-green-400 mb-4">Questions & Discussion</h3>
          <p className="text-lg text-gray-300 mb-2">Contact: +21621021867</p>
          <p className="text-gray-400">HoloEdu AI — AI + Holograms for an Unbeatable Generation</p>
        </div>

        <div className="text-lg text-green-400 italic">"Your investment today creates legends tomorrow"</div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 p-6 rounded-lg border border-green-500/30">
            <h3 className="text-3xl font-bold text-green-400 mb-2">$500K</h3>
            <p className="text-gray-300">Seed Funding</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-900/20 to-teal-900/20 p-6 rounded-lg border border-emerald-500/30">
            <h3 className="text-3xl font-bold text-emerald-400 mb-2">10x</h3>
            <p className="text-gray-300">ROI Potential</p>
          </div>
          <div className="bg-gradient-to-br from-teal-900/20 to-green-900/20 p-6 rounded-lg border border-teal-500/30">
            <h3 className="text-3xl font-bold text-teal-400 mb-2">3-5 Years</h3>
            <p className="text-gray-300">Timeline</p>
          </div>
        </div>
      </div>
    </section>
  )
}
