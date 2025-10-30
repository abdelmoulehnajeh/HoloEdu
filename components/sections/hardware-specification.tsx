"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function HardwareSpecification() {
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

    // Main projector body - rounded rectangular shape
    const bodyGeometry = new THREE.BoxGeometry(0.8, 1, 0.6)
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x7c3aed })
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
    body.position.y = 0.3
    group.add(body)

    // Rounded corners effect with spheres
    const cornerRadius = 0.15
    const corners = [
      { x: 0.4, y: 1.3, z: 0.3 },
      { x: -0.4, y: 1.3, z: 0.3 },
      { x: 0.4, y: -0.7, z: 0.3 },
      { x: -0.4, y: -0.7, z: 0.3 },
    ]
    corners.forEach((corner) => {
      const cornerGeometry = new THREE.SphereGeometry(cornerRadius, 16, 16)
      const cornerMaterial = new THREE.MeshPhongMaterial({ color: 0x7c3aed })
      const cornerMesh = new THREE.Mesh(cornerGeometry, cornerMaterial)
      cornerMesh.position.set(corner.x, corner.y, corner.z)
      group.add(cornerMesh)
    })

    // Lens at the front
    const lensGeometry = new THREE.CylinderGeometry(0.25, 0.25, 0.1, 32)
    const lensMaterial = new THREE.MeshPhongMaterial({
      color: 0x00d4ff,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.8,
    })
    const lens = new THREE.Mesh(lensGeometry, lensMaterial)
    lens.rotation.z = Math.PI / 2
    lens.position.set(0, 0.3, 0.35)
    group.add(lens)

    // Projection cone - represents the hologram field
    const coneGeometry = new THREE.ConeGeometry(1.2, 2, 32)
    const coneMaterial = new THREE.MeshPhongMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.15,
      wireframe: false,
    })
    const cone = new THREE.Mesh(coneGeometry, coneMaterial)
    cone.position.y = -1.2
    group.add(cone)

    // Projection field lines
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const lineGeometry = new THREE.BufferGeometry()
      const positions = new Float32Array([0, 0.3, 0, Math.cos(angle) * 1.2, -1.5, Math.sin(angle) * 1.2])
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
      const lineMaterial = new THREE.LineBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.4 })
      const line = new THREE.Line(lineGeometry, lineMaterial)
      group.add(line)
    }

    // Hologram avatar - more detailed representation
    const avatarGeometry = new THREE.IcosahedronGeometry(0.5, 5)
    const avatarMaterial = new THREE.MeshPhongMaterial({
      color: 0x00d4ff,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.6,
      wireframe: false,
    })
    const avatar = new THREE.Mesh(avatarGeometry, avatarMaterial)
    avatar.position.y = -2
    group.add(avatar)

    // Avatar glow halo
    const haloGeometry = new THREE.TorusGeometry(0.7, 0.1, 16, 100)
    const haloMaterial = new THREE.MeshPhongMaterial({
      color: 0x00d4ff,
      emissive: 0x00d4ff,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.5,
    })
    const halo = new THREE.Mesh(haloGeometry, haloMaterial)
    halo.position.y = -2
    halo.rotation.x = Math.PI / 4
    group.add(halo)

    // Specification indicators with labels
    const specs = [
      { label: "15-20cm", angle: 0, color: 0xfbbf24 },
      { label: "1080p", angle: Math.PI / 2, color: 0x34d399 },
      { label: "20-30W", angle: Math.PI, color: 0xf87171 },
      { label: "WiFi/BT", angle: (3 * Math.PI) / 2, color: 0x60a5fa },
    ]

    specs.forEach((spec) => {
      const sphereGeometry = new THREE.SphereGeometry(0.2, 16, 16)
      const sphereMaterial = new THREE.MeshPhongMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.3,
      })
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
      sphere.position.set(Math.cos(spec.angle) * 2, 0.3, Math.sin(spec.angle) * 2)
      group.add(sphere)

      // Connection line to projector
      const lineGeometry = new THREE.BufferGeometry()
      const linePositions = new Float32Array([0, 0.3, 0, Math.cos(spec.angle) * 2, 0.3, Math.sin(spec.angle) * 2])
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3))
      const lineMaterial = new THREE.LineBasicMaterial({ color: spec.color, transparent: true, opacity: 0.4 })
      const line = new THREE.Line(lineGeometry, lineMaterial)
      group.add(line)
    })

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

      // Rotate projector
      group.rotation.x += 0.002
      group.rotation.y += 0.003

      // Animate avatar
      avatar.rotation.x += 0.005
      avatar.rotation.y += 0.008
      avatar.position.y = -2 + Math.sin(time * 1.5) * 0.2

      // Animate halo
      halo.rotation.z += 0.01
      halo.scale.x = 1 + Math.sin(time * 2) * 0.1
      halo.scale.y = 1 + Math.sin(time * 2) * 0.1

      // Pulse lens
      lens.material.emissiveIntensity = 0.4 + Math.sin(time * 2) * 0.2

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
              Hologram Hardware
            </h2>
            <p className="text-lg text-gray-300">Proprietary holographic projector with advanced specifications:</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Dimensions</p>
                <p className="text-lg font-semibold text-purple-400">15-20cm</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Resolution</p>
                <p className="text-lg font-semibold text-cyan-400">1080p 3D</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Power</p>
                <p className="text-lg font-semibold text-amber-400">20-30W</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Connectivity</p>
                <p className="text-lg font-semibold text-emerald-400">WiFi/BT</p>
              </div>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm text-gray-400 mb-2">Security Features</p>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Unique device ID for content protection</li>
                <li>• End-to-end encryption</li>
                <li>• Biometric authentication</li>
                <li>• Proprietary encryption protocol</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
