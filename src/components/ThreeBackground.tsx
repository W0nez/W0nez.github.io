import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function ThreeBackground() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = host.current
    if (!root) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0, 13)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      root.classList.add('three-fallback')
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(root.clientWidth, root.clientHeight)
    renderer.setClearColor(0x000000, 0)
    root.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.42,
      roughness: 0.22,
      transparent: true,
      opacity: 0.52,
      transmission: 0.12,
      thickness: 0.8,
      wireframe: true,
    })

    const geometries: THREE.BufferGeometry[] = [
      new THREE.IcosahedronGeometry(2.15, 1),
      new THREE.TorusKnotGeometry(1.45, 0.035, 180, 12, 2, 3),
      new THREE.OctahedronGeometry(1.25, 1),
    ]
    const meshes = geometries.map((geometry, index) => {
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(index === 0 ? 3.5 : index === 1 ? -3.8 : 0, index === 0 ? 1.2 : index === 1 ? -1.5 : 3.2, index * -1.4)
      mesh.rotation.set(index * 0.5, index * 0.8, index * 0.3)
      mesh.scale.setScalar(index === 1 ? 0.82 : index === 2 ? 0.62 : 1)
      group.add(mesh)
      return mesh
    })

    scene.add(new THREE.AmbientLight(0xffffff, 1.4))
    const key = new THREE.PointLight(0xffffff, 18, 30)
    key.position.set(4, 5, 8)
    scene.add(key)
    const violet = new THREE.PointLight(0xffffff, 12, 24)
    violet.position.set(-5, -3, 5)
    scene.add(violet)

    const pointer = { x: 0, y: 0 }
    const onPointer = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.35
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.25
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    const resize = () => {
      const width = root.clientWidth
      const height = root.clientHeight
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(root)

    let frame = 0
    let animation = 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const render = () => {
      animation = requestAnimationFrame(render)
      if (!reduced) {
        group.rotation.y += 0.0007
        group.rotation.x += (pointer.y - group.rotation.x) * 0.002
        group.rotation.z += (pointer.x - group.rotation.z) * 0.002
        meshes.forEach((mesh, index) => {
          mesh.rotation.x += 0.0005 + index * 0.00015
          mesh.rotation.y -= 0.0006 + index * 0.0001
        })
      }
      renderer.render(scene, camera)
      frame++
    }
    render()

    return () => {
      cancelAnimationFrame(animation)
      window.removeEventListener('pointermove', onPointer)
      observer.disconnect()
      geometries.forEach(geometry => geometry.dispose())
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className="three-background" aria-hidden="true" />
}
