"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function VisionEcosystem() {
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

    // Central vision sphere
    const coreGeometry = new THREE.SphereGeometry(1.5, 32, 32)
    const coreMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ff88,
      emissive: 0x00ff88,
      transparent: true,
      opacity: 0.8,
    })
    const coreSphere = new THREE.Mesh(coreGeometry, coreMaterial)
    scene.add(coreSphere)

    // Ecosystem nodes - representing different aspects
    const nodes = [
      { label: "Academic Excellence", color: 0x00ffff, angle: 0 },
      { label: "Spiritual Growth", color: 0xff00ff, angle: Math.PI / 2 },
      { label: "Life Skills", color: 0xffff00, angle: Math.PI },
      { label: "Time Management", color: 0xff6600, angle: (3 * Math.PI) / 2 },
    ]

    const nodeMeshes: THREE.Mesh[] = []
    const nodePositions: THREE.Vector3[] = []

    nodes.forEach((node) => {
      const x = Math.cos(node.angle) * 5
      const y = Math.sin(node.angle) * 5

      const geometry = new THREE.SphereGeometry(0.6, 32, 32)
      const material = new THREE.MeshPhongMaterial({
        color: node.color,
        emissive: node.color,
        transparent: true,
        opacity: 0.7,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(x, y, 0)
      scene.add(mesh)
      nodeMeshes.push(mesh)
      nodePositions.push(new THREE.Vector3(x, y, 0))

      // Connection lines
      const lineGeometry = new THREE.BufferGeometry()
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0, 0, x, y, 0]), 3))
      const lineMaterial = new THREE.LineBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.3,
      })
      const line = new THREE.Line(lineGeometry, lineMaterial)
      scene.add(line)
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

      // Pulsing core
      coreSphere.scale.x = 1 + Math.sin(time) * 0.15
      coreSphere.scale.y = 1 + Math.sin(time) * 0.15
      coreSphere.scale.z = 1 + Math.sin(time) * 0.15

      // Orbiting nodes
      nodeMeshes.forEach((mesh, index) => {
        const angle = time + (index * Math.PI) / 2
        mesh.position.x = Math.cos(angle) * 5
        mesh.position.y = Math.sin(angle) * 5
        mesh.rotation.x += 0.01
        mesh.rotation.y += 0.01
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
          <div className="h-96" />
          <div>
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent">
              Our Vision
            </h2>
            <p className="text-xl text-gray-300 mb-6">Creating a Super Generation: Committed, Successful, Educated</p>
            <div className="space-y-6">
              <div className="p-4 border-l-4 border-green-400 bg-green-400/10 rounded">
                <h3 className="text-lg font-bold text-green-400 mb-2">Mission</h3>
                <p className="text-gray-300">
                  Use AI and holograms to deliver personalized, immersive education blending academics, Islamic
                  teachings, and life skills
                </p>
              </div>
              <div className="p-4 border-l-4 border-cyan-400 bg-cyan-400/10 rounded">
                <h3 className="text-lg font-bold text-cyan-400 mb-2">Goal</h3>
                <p className="text-gray-300">
                  Produce extraordinary individuals—intellectually sharp, spiritually grounded, and time-efficient
                </p>
              </div>
              <div className="p-4 border-l-4 border-purple-400 bg-purple-400/10 rounded">
                <h3 className="text-lg font-bold text-purple-400 mb-2">Unique Angle</h3>
                <p className="text-gray-300">
                  Parents scan their face to create personalized hologram avatars, making learning interactive and
                  familial
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
