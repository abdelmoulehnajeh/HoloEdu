"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function AISystemsVisualization() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0a1628)
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 2 / 500, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth / 2, 500)
    containerRef.current.appendChild(renderer.domElement)
    camera.position.set(0, 0, 3)

    // Create the face geometry exactly like the reference
    const faceGroup = new THREE.Group()
    
    // Define all face vertices
    const vertices = []
    const lines = []
    
    // HEAD OUTLINE - oval shape
    const headOutline = []
    for (let i = 0; i <= 32; i++) {
      const angle = (i / 32) * Math.PI * 2
      const x = Math.cos(angle) * 0.7
      const y = Math.sin(angle) * 0.95
      headOutline.push(new THREE.Vector3(x, y, 0))
    }
    
    // FOREHEAD HORIZONTAL LINES
    const foreheadLines = [
      [new THREE.Vector3(-0.65, 0.7, 0), new THREE.Vector3(0.65, 0.7, 0)],
      [new THREE.Vector3(-0.6, 0.55, 0), new THREE.Vector3(0.6, 0.55, 0)],
    ]
    
    // EYE LEVEL LINE
    const eyeLine = [new THREE.Vector3(-0.7, 0.35, 0), new THREE.Vector3(0.7, 0.35, 0)]
    
    // LEFT EYE - diamond shape
    const leftEye = [
      new THREE.Vector3(-0.25, 0.35, 0),
      new THREE.Vector3(-0.35, 0.45, 0),
      new THREE.Vector3(-0.45, 0.35, 0),
      new THREE.Vector3(-0.35, 0.25, 0),
      new THREE.Vector3(-0.25, 0.35, 0),
    ]
    
    // RIGHT EYE - diamond shape
    const rightEye = [
      new THREE.Vector3(0.25, 0.35, 0),
      new THREE.Vector3(0.35, 0.45, 0),
      new THREE.Vector3(0.45, 0.35, 0),
      new THREE.Vector3(0.35, 0.25, 0),
      new THREE.Vector3(0.25, 0.35, 0),
    ]
    
    // CENTER VERTICAL LINE
    const centerLine = [
      new THREE.Vector3(0, 0.95, 0),
      new THREE.Vector3(0, -0.95, 0),
    ]
    
    // EYEBROW LINES
    const leftEyebrow = [
      new THREE.Vector3(-0.5, 0.52, 0),
      new THREE.Vector3(-0.35, 0.58, 0),
      new THREE.Vector3(-0.2, 0.52, 0),
    ]
    const rightEyebrow = [
      new THREE.Vector3(0.2, 0.52, 0),
      new THREE.Vector3(0.35, 0.58, 0),
      new THREE.Vector3(0.5, 0.52, 0),
    ]
    
    // NOSE
    const nose = [
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(-0.08, 0.15, 0),
      new THREE.Vector3(0, 0.15, 0),
      new THREE.Vector3(0.08, 0.15, 0),
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(-0.12, -0.05, 0),
      new THREE.Vector3(-0.08, -0.1, 0),
      new THREE.Vector3(0, -0.08, 0),
      new THREE.Vector3(0.08, -0.1, 0),
      new THREE.Vector3(0.12, -0.05, 0),
    ]
    
    // MOUTH LEVEL LINE
    const mouthLine = [new THREE.Vector3(-0.55, -0.35, 0), new THREE.Vector3(0.55, -0.35, 0)]
    
    // MOUTH
    const mouth = [
      new THREE.Vector3(-0.3, -0.35, 0),
      new THREE.Vector3(-0.25, -0.42, 0),
      new THREE.Vector3(0, -0.45, 0),
      new THREE.Vector3(0.25, -0.42, 0),
      new THREE.Vector3(0.3, -0.35, 0),
    ]
    const mouthTop = [
      new THREE.Vector3(-0.25, -0.35, 0),
      new THREE.Vector3(0, -0.32, 0),
      new THREE.Vector3(0.25, -0.35, 0),
    ]
    
    // CHIN LINES
    const chinLines = [
      [new THREE.Vector3(-0.5, -0.6, 0), new THREE.Vector3(0.5, -0.6, 0)],
      [new THREE.Vector3(-0.35, -0.75, 0), new THREE.Vector3(0.35, -0.75, 0)],
    ]
    
    // CHEEKBONE LINES
    const leftCheek = [
      new THREE.Vector3(-0.7, 0.35, 0),
      new THREE.Vector3(-0.65, 0.1, 0),
      new THREE.Vector3(-0.6, -0.15, 0),
    ]
    const rightCheek = [
      new THREE.Vector3(0.7, 0.35, 0),
      new THREE.Vector3(0.65, 0.1, 0),
      new THREE.Vector3(0.6, -0.15, 0),
    ]
    
    // JAW LINES
    const leftJaw = [
      new THREE.Vector3(-0.6, -0.15, 0),
      new THREE.Vector3(-0.55, -0.35, 0),
      new THREE.Vector3(-0.5, -0.6, 0),
      new THREE.Vector3(-0.35, -0.75, 0),
      new THREE.Vector3(0, -0.85, 0),
    ]
    const rightJaw = [
      new THREE.Vector3(0.6, -0.15, 0),
      new THREE.Vector3(0.55, -0.35, 0),
      new THREE.Vector3(0.5, -0.6, 0),
      new THREE.Vector3(0.35, -0.75, 0),
      new THREE.Vector3(0, -0.85, 0),
    ]
    
    // DIAGONAL LINES connecting features
    const diagonals = [
      [new THREE.Vector3(-0.5, 0.52, 0), new THREE.Vector3(-0.35, 0.45, 0)],
      [new THREE.Vector3(-0.2, 0.52, 0), new THREE.Vector3(-0.25, 0.35, 0)],
      [new THREE.Vector3(0.2, 0.52, 0), new THREE.Vector3(0.25, 0.35, 0)],
      [new THREE.Vector3(0.5, 0.52, 0), new THREE.Vector3(0.35, 0.45, 0)],
      
      [new THREE.Vector3(-0.45, 0.35, 0), new THREE.Vector3(-0.65, 0.1, 0)],
      [new THREE.Vector3(0.45, 0.35, 0), new THREE.Vector3(0.65, 0.1, 0)],
      
      [new THREE.Vector3(-0.35, 0.25, 0), new THREE.Vector3(-0.08, 0.15, 0)],
      [new THREE.Vector3(0.35, 0.25, 0), new THREE.Vector3(0.08, 0.15, 0)],
      
      [new THREE.Vector3(-0.12, -0.05, 0), new THREE.Vector3(-0.3, -0.35, 0)],
      [new THREE.Vector3(0.12, -0.05, 0), new THREE.Vector3(0.3, -0.35, 0)],
      
      [new THREE.Vector3(-0.25, -0.42, 0), new THREE.Vector3(-0.35, -0.75, 0)],
      [new THREE.Vector3(0.25, -0.42, 0), new THREE.Vector3(0.35, -0.75, 0)],
    ]
    
    // Create line material
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.9,
    })
    
    // Helper function to create lines
    const createLine = (points) => {
      const geometry = new THREE.BufferGeometry().setFromPoints(points)
      return new THREE.Line(geometry, lineMaterial)
    }
    
    // Add all lines to the face group
    faceGroup.add(createLine(headOutline))
    foreheadLines.forEach(line => faceGroup.add(createLine(line)))
    faceGroup.add(createLine(eyeLine))
    faceGroup.add(createLine(leftEye))
    faceGroup.add(createLine(rightEye))
    faceGroup.add(createLine(centerLine))
    faceGroup.add(createLine(leftEyebrow))
    faceGroup.add(createLine(rightEyebrow))
    
    // Add nose segments
    faceGroup.add(createLine([nose[0], nose[1]]))
    faceGroup.add(createLine([nose[0], nose[2]]))
    faceGroup.add(createLine([nose[0], nose[3]]))
    faceGroup.add(createLine([nose[1], nose[4]]))
    faceGroup.add(createLine([nose[2], nose[4]]))
    faceGroup.add(createLine([nose[3], nose[4]]))
    faceGroup.add(createLine([nose[4], nose[5]]))
    faceGroup.add(createLine([nose[4], nose[9]]))
    faceGroup.add(createLine([nose[5], nose[6]]))
    faceGroup.add(createLine([nose[9], nose[8]]))
    faceGroup.add(createLine([nose[6], nose[7]]))
    faceGroup.add(createLine([nose[7], nose[8]]))
    
    faceGroup.add(createLine(mouthLine))
    faceGroup.add(createLine(mouth))
    faceGroup.add(createLine(mouthTop))
    chinLines.forEach(line => faceGroup.add(createLine(line)))
    faceGroup.add(createLine(leftCheek))
    faceGroup.add(createLine(rightCheek))
    faceGroup.add(createLine(leftJaw))
    faceGroup.add(createLine(rightJaw))
    diagonals.forEach(line => faceGroup.add(createLine(line)))
    
    faceGroup.position.y = 0.3
    scene.add(faceGroup)

    // Horizontal scanning line
    const scanLineGeometry = new THREE.BufferGeometry()
    const scanLinePositions = new Float32Array([-2, 0, 0, 2, 0, 0])
    scanLineGeometry.setAttribute("position", new THREE.BufferAttribute(scanLinePositions, 3))
    const scanLineMaterial = new THREE.LineBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.8,
    })
    const scanLine = new THREE.Line(scanLineGeometry, scanLineMaterial)
    scanLine.position.y = 0.3
    scene.add(scanLine)

    // Radar at bottom
    const radarGroup = new THREE.Group()
    radarGroup.position.y = -2.2

    // Concentric circles
    for (let i = 1; i <= 5; i++) {
      const circleGeometry = new THREE.BufferGeometry()
      const points = []
      for (let j = 0; j <= 64; j++) {
        const angle = (j / 64) * Math.PI * 2
        points.push(new THREE.Vector3(Math.cos(angle) * (i * 0.25), Math.sin(angle) * (i * 0.25), 0))
      }
      circleGeometry.setFromPoints(points)
      const circleMaterial = new THREE.LineBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: 0.5 - i * 0.06,
      })
      const circle = new THREE.Line(circleGeometry, circleMaterial)
      radarGroup.add(circle)
    }

    // Radial lines
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const lineGeometry = new THREE.BufferGeometry()
      const positions = new Float32Array([0, 0, 0, Math.cos(angle) * 1.3, Math.sin(angle) * 1.3, 0])
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: 0.35,
      })
      const line = new THREE.Line(lineGeometry, lineMaterial)
      radarGroup.add(line)
    }

    // Central glowing point
    const centerGeometry = new THREE.SphereGeometry(0.12, 16, 16)
    const centerMaterial = new THREE.MeshBasicMaterial({ color: 0x00ffff })
    const centerPoint = new THREE.Mesh(centerGeometry, centerMaterial)
    radarGroup.add(centerPoint)

    scene.add(radarGroup)

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    let animationId: number
    let time = 0
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      time += 0.01

      faceGroup.rotation.y = Math.sin(time * 0.3) * 0.15
      faceGroup.rotation.x = Math.sin(time * 0.2) * 0.1

      // Animate scanning line
      const scanLineY = 0.3 + Math.sin(time * 1.5) * 1.3
      scanLine.position.y = scanLineY

      // Animate radar
      radarGroup.rotation.z += 0.01

      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (containerRef.current) {
        const width = window.innerWidth / 2
        camera.aspect = width / 500
        camera.updateProjectionMatrix()
        renderer.setSize(width, 500)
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
          {/* 3D Facial Recognition Visualization */}
          <div ref={containerRef} className="h-full rounded-lg overflow-hidden" />

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              AI Systems Architecture
            </h2>
            <p className="text-lg text-gray-300">Cloud-based machine learning systems powering personalization:</p>
            <div className="space-y-4">
              <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-red-500">
                <h3 className="font-semibold text-red-400">Facial Recognition</h3>
                <p className="text-sm text-gray-400">Parent face scanning for hologram avatar generation</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-teal-500">
                <h3 className="font-semibold text-teal-400">Voice Analysis</h3>
                <p className="text-sm text-gray-400">Voice tone capture for realistic avatar speech synthesis</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-yellow-500">
                <h3 className="font-semibold text-yellow-400">Behavior Analysis</h3>
                <p className="text-sm text-gray-400">Real-time understanding of child preferences and learning pace</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg border-l-4 border-emerald-500">
                <h3 className="font-semibold text-emerald-400">Content Personalization</h3>
                <p className="text-sm text-gray-400">Adaptive curriculum adjustments based on performance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
