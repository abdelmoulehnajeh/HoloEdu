"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function PlatformArchitecture() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 2 / 400, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth / 2, 400)
    containerRef.current.appendChild(renderer.domElement)
    camera.position.z = 5

    // Create platform architecture visualization
    const group = new THREE.Group()

    // Mobile app (left)
    const phoneGeometry = new THREE.BoxGeometry(0.8, 1.5, 0.1)
    const phoneMaterial = new THREE.MeshPhongMaterial({ color: 0x1a1a2e })
    const phone = new THREE.Mesh(phoneGeometry, phoneMaterial)
    phone.position.x = -1.5
    group.add(phone)

    // Screen glow
    const screenGeometry = new THREE.PlaneGeometry(0.7, 1.4)
    const screenMaterial = new THREE.MeshBasicMaterial({ color: 0x00d4ff })
    const screen = new THREE.Mesh(screenGeometry, screenMaterial)
    screen.position.set(-1.5, 0, 0.1)
    group.add(screen)

    // Hologram projector (center)
    const projectorGeometry = new THREE.CylinderGeometry(0.6, 0.6, 0.8, 32)
    const projectorMaterial = new THREE.MeshPhongMaterial({ color: 0x7c3aed })
    const projector = new THREE.Mesh(projectorGeometry, projectorMaterial)
    projector.position.x = 0
    group.add(projector)

    // Hologram glow
    const glowGeometry = new THREE.SphereGeometry(1.2, 32, 32)
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.2,
    })
    const glow = new THREE.Mesh(glowGeometry, glowMaterial)
    glow.position.x = 0
    group.add(glow)

    // Cloud/AI (right)
    const cloudGeometry = new THREE.IcosahedronGeometry(0.7, 4)
    const cloudMaterial = new THREE.MeshPhongMaterial({ color: 0x06b6d4 })
    const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial)
    cloud.position.x = 1.5
    group.add(cloud)

    // Connection lines
    const lineGeometry = new THREE.BufferGeometry()
    const linePositions = new Float32Array([-1.5, 0, 0, 0, 0, 0, 0, 0, 0, 1.5, 0, 0])
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3))
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x00d4ff })
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial)
    group.add(lines)

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)
    const pointLight = new THREE.PointLight(0xffffff, 0.8)
    pointLight.position.set(5, 5, 5)
    scene.add(pointLight)

    scene.add(group)

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      phone.rotation.y += 0.005
      projector.rotation.y += 0.003
      cloud.rotation.x += 0.002
      cloud.rotation.y += 0.003
      glow.rotation.z += 0.001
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
    <section className="min-h-screen bg-gradient-to-b from-black to-slate-900 flex items-center py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 3D Visualization */}
          <div ref={containerRef} className="h-96 rounded-lg overflow-hidden" />

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Platform Architecture
            </h2>
            <p className="text-lg text-gray-300">HoloEdu AI integrates three core components:</p>
            <div className="space-y-4">
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-xl font-semibold text-purple-400">Mobile Application</h3>
                <p className="text-gray-400">
                  iOS and Android apps for user registration, subscription management, daily scheduling, and real-time
                  monitoring
                </p>
              </div>
              <div className="border-l-4 border-cyan-500 pl-4">
                <h3 className="text-xl font-semibold text-cyan-400">Hologram Hardware</h3>
                <p className="text-gray-400">
                  Compact projector unit (15-20cm) with 3D projection, WiFi/Bluetooth connectivity, and end-to-end
                  encryption
                </p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-xl font-semibold text-blue-400">AI & Cloud Systems</h3>
                <p className="text-gray-400">
                  Cloud-based infrastructure for facial recognition, voice synthesis, behavior analysis, and content
                  personalization
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
