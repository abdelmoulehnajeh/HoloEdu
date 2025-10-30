"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function SolutionArchitecture() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 12

    // Mobile app representation
    const phoneGeometry = new THREE.BoxGeometry(1, 2, 0.2)
    const phoneMaterial = new THREE.MeshPhongMaterial({
      color: 0x1a1a1a,
      emissive: 0x333333,
    })
    const phone = new THREE.Mesh(phoneGeometry, phoneMaterial)
    phone.position.x = -4
    scene.add(phone)

    // Screen glow
    const screenGeometry = new THREE.BoxGeometry(0.9, 1.9, 0.1)
    const screenMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      emissive: 0x0088ff,
      transparent: true,
      opacity: 0.6,
    })
    const screen = new THREE.Mesh(screenGeometry, screenMaterial)
    screen.position.x = -4
    screen.position.z = 0.15
    scene.add(screen)

    // Hologram projector box
    const projectorGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5)
    const projectorMaterial = new THREE.MeshPhongMaterial({
      color: 0x1a1a1a,
      emissive: 0x333333,
    })
    const projector = new THREE.Mesh(projectorGeometry, projectorMaterial)
    projector.position.x = 4
    scene.add(projector)

    // Hologram beam
    const beamGeometry = new THREE.ConeGeometry(1, 3, 32)
    const beamMaterial = new THREE.MeshPhongMaterial({
      color: 0xff00ff,
      emissive: 0xff00ff,
      transparent: true,
      opacity: 0.3,
    })
    const beam = new THREE.Mesh(beamGeometry, beamMaterial)
    beam.position.x = 4
    beam.position.z = 2
    beam.rotation.x = Math.PI / 2
    scene.add(beam)

    // Hologram avatar
    const avatarGeometry = new THREE.SphereGeometry(0.8, 32, 32)
    const avatarMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      emissive: 0x0088ff,
      transparent: true,
      opacity: 0.7,
    })
    const avatar = new THREE.Mesh(avatarGeometry, avatarMaterial)
    avatar.position.x = 4
    avatar.position.z = 3.5
    scene.add(avatar)

    // Connection line
    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-3, 0, 0, 3, 0, 0]), 3))
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.5,
    })
    const line = new THREE.Line(lineGeometry, lineMaterial)
    scene.add(line)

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

      phone.rotation.y = Math.sin(time * 0.5) * 0.3
      projector.rotation.y = Math.sin(time * 0.5 + Math.PI) * 0.3
      avatar.rotation.x += 0.01
      avatar.rotation.y += 0.015
      avatar.position.z = 3.5 + Math.sin(time) * 0.3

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
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              The Solution
            </h2>
            <p className="text-xl text-gray-300 mb-6">HoloEdu AI Platform: One Platform, Infinite Possibilities</p>
            <ul className="space-y-4 text-lg text-gray-400">
              <li className="flex items-start">
                <span className="text-blue-400 mr-3 text-2xl">→</span>
                <span>
                  <strong>All-in-one:</strong> Mobile app + compact hologram projector box (~$100-200)
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-3 text-2xl">→</span>
                <span>
                  <strong>Parent Setup:</strong> Scan parent's face to generate custom hologram avatar
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-3 text-2xl">→</span>
                <span>
                  <strong>AI Scheduling:</strong> Intelligent time management for Quran, prayers, and learning
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-3 text-2xl">→</span>
                <span>
                  <strong>Holistic:</strong> School support, Quran teaching, life skills via immersive holograms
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
