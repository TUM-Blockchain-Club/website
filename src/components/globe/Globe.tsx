'use client'

import { cn } from '@/lib/utils'
import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { CatmullRomCurve3, Vector3 } from 'three'

export interface GlobeProps {
  rotationSpeed?: number
  flyingDotCount?: number
  className?: string
}

interface ActiveFlyingDot {
  mesh: THREE.Mesh
  curve: CatmullRomCurve3
  t: number
}

const FLYING_DOT_SPEED = 0.0025
const SPAWN_INTERVAL_MS = 350

export const Globe = ({ className, rotationSpeed = 0.001, flyingDotCount = 25 }: GlobeProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 2000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

    const size = getRendererSize()
    renderer.setSize(size, size)
    container.appendChild(renderer.domElement)

    const sphereRadius = 250
    const sphereSegments = 64
    const sphereGeometry = new THREE.SphereGeometry(sphereRadius, sphereSegments, sphereSegments)

    const positions = sphereGeometry.attributes.position.array
    const dots: Vector3[] = []
    for (let i = 0; i < positions.length; i += 3) {
      const vertex = new Vector3(positions[i], positions[i + 1], positions[i + 2])
      vertex.normalize().multiplyScalar(sphereRadius)
      if (vertex.y < 0) {
        dots.push(vertex)
      }
    }
    sphereGeometry.dispose()

    camera.position.set(0, -100, 600)
    camera.lookAt(0, 0, 0)

    const colors = new Float32Array(dots.length * 3)
    for (let i = 0; i < dots.length; i++) {
      const intensity = 1 - Math.min(dots[i].distanceTo(camera.position) / 800, 1)
      colors[i * 3] = intensity
      colors[i * 3 + 1] = intensity
      colors[i * 3 + 2] = intensity
    }

    const pointsGeometry = new THREE.BufferGeometry().setFromPoints(dots)
    pointsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const dotMaterial = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
    })
    const points = new THREE.Points(pointsGeometry, dotMaterial)
    scene.add(points)

    const flyingDotGeometry = new THREE.SphereGeometry(2, 12, 12)
    const flyingDotMaterial = new THREE.MeshBasicMaterial({ color: 0x9578c9 })
    const activeDots: ActiveFlyingDot[] = []

    const spawnFlyingDot = () => {
      if (activeDots.length >= flyingDotCount || dots.length < 2) return

      const startIndex = Math.floor(Math.random() * dots.length)
      let endIndex = Math.floor(Math.random() * dots.length)
      while (endIndex === startIndex) {
        endIndex = Math.floor(Math.random() * dots.length)
      }

      const start = dots[startIndex]
      const end = dots[endIndex]
      const midPoint = new Vector3().addVectors(start, end).multiplyScalar(0.5)
      const arcHeight = start.distanceTo(end) * 0.4
      const upwardOffset = new Vector3().addVectors(start, end).normalize().multiplyScalar(arcHeight)
      midPoint.add(upwardOffset)

      const curve = new CatmullRomCurve3([start, start.clone(), midPoint, end.clone(), end])
      const mesh = new THREE.Mesh(flyingDotGeometry, flyingDotMaterial)
      mesh.position.copy(start)
      scene.add(mesh)
      activeDots.push({ mesh, curve, t: 0 })
    }

    let frameId: number | null = null
    let isVisible = true
    let isTabVisible = !document.hidden
    let lastSpawnTime = 0

    const stopLoop = () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId)
        frameId = null
      }
    }

    const animate = (now: number) => {
      if (!isVisible || !isTabVisible) {
        frameId = null
        return
      }

      frameId = requestAnimationFrame(animate)
      scene.rotation.y += rotationSpeed

      if (now - lastSpawnTime >= SPAWN_INTERVAL_MS && activeDots.length < flyingDotCount) {
        spawnFlyingDot()
        lastSpawnTime = now
      }

      for (let i = activeDots.length - 1; i >= 0; i--) {
        const dot = activeDots[i]
        dot.t += FLYING_DOT_SPEED
        if (dot.t <= 1) {
          dot.mesh.position.copy(dot.curve.getPointAt(dot.t))
        } else {
          scene.remove(dot.mesh)
          activeDots.splice(i, 1)
        }
      }

      renderer.render(scene, camera)
    }

    const startLoop = () => {
      if (reducedMotion || frameId !== null || !isVisible || !isTabVisible) return
      frameId = requestAnimationFrame(animate)
    }

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden
      if (isTabVisible) {
        startLoop()
      } else {
        stopLoop()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { rootMargin: '100px' },
    )
    observer.observe(container)

    const handleResize = () => {
      const nextSize = getRendererSize()
      camera.aspect = 1
      camera.updateProjectionMatrix()
      renderer.setSize(nextSize, nextSize)
      if (reducedMotion) {
        renderer.render(scene, camera)
      }
    }

    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)

    renderer.render(scene, camera)
    startLoop()

    return () => {
      stopLoop()
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      for (const dot of activeDots) {
        scene.remove(dot.mesh)
      }
      activeDots.length = 0
      pointsGeometry.dispose()
      dotMaterial.dispose()
      flyingDotGeometry.dispose()
      flyingDotMaterial.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [rotationSpeed, flyingDotCount])

  return (
    <div
      ref={containerRef}
      className={cn(className, 'overflow-x-hidden', 'flex items-center justify-center w-screen')}
    />
  )
}

function getRendererSize(): number {
  return Math.min(Math.max(window.innerWidth, window.innerHeight), 1440)
}
