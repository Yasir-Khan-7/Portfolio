'use client'

import { useEffect, useRef, useState } from 'react'
import { asset } from '@/lib/site'

/**
 * The 3D laptop in the hero. Drag to turn it in any direction.
 *
 * three.js is loaded only in the browser and only when this component mounts,
 * so it stays out of the first page load. The page keeps scrolling normally:
 * zoom is off, and on touch screens a vertical swipe still scrolls the page.
 *
 * Model: "Laptop Retro" by Roal06r, CC BY 4.0 (credited in the small info tip).
 */
export function HeroLaptop() {
  const holder = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')

  useEffect(() => {
    const el = holder.current
    if (!el) return
    let dispose = () => {}
    let cancelled = false

    ;(async () => {
      try {
        const THREE = await import('three')
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js')
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
        if (cancelled) return

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        const canvas = renderer.domElement
        canvas.setAttribute('role', 'img')
        canvas.setAttribute('aria-label', '3D model of a retro laptop. Drag to rotate it.')
        el.appendChild(canvas)

        const scene = new THREE.Scene()
        const pmrem = new THREE.PMREMGenerator(renderer)
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
        const key = new THREE.DirectionalLight(0xffffff, 1.6)
        key.position.set(3, 5, 4)
        scene.add(key)

        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)

        const controls = new OrbitControls(camera, canvas)
        controls.enableZoom = false
        controls.enablePan = false
        controls.enableDamping = true
        controls.dampingFactor = 0.08
        controls.rotateSpeed = 0.9
        // Full sphere: every direction, including from below.
        controls.minPolarAngle = 0
        controls.maxPolarAngle = Math.PI
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        controls.autoRotate = !calm
        controls.autoRotateSpeed = 1.1
        // Let a vertical swipe scroll the page on phones; a sideways drag turns the model.
        canvas.style.touchAction = 'pan-y'

        const gltf = await new GLTFLoader().loadAsync(asset('/models/laptop_retro.glb'))
        if (cancelled) return
        const model = gltf.scene
        const box = new THREE.Box3().setFromObject(model)
        const size = box.getSize(new THREE.Vector3())
        const centre = box.getCenter(new THREE.Vector3())
        model.position.sub(centre) // spin around its own middle
        scene.add(model)

        const radius = size.length() / 2
        const distance = (radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2))) * 0.8
        camera.position.set(distance * 0.55, distance * 0.38, distance * 0.74)
        camera.near = distance / 50
        camera.far = distance * 10
        controls.target.set(0, 0, 0)
        controls.update()

        const resize = () => {
          const w = el.clientWidth
          const h = el.clientHeight
          if (!w || !h) return
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
        }
        const sizes = new ResizeObserver(resize)
        sizes.observe(el)
        resize()

        // Draw only while the hero is on screen.
        let frame = 0
        let visible = true
        const tick = () => {
          controls.update()
          renderer.render(scene, camera)
          frame = visible ? requestAnimationFrame(tick) : 0
        }
        const watcher = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          if (visible && !frame) frame = requestAnimationFrame(tick)
        })
        watcher.observe(el)

        // Once someone takes hold, stop the idle spin for good.
        const stopSpin = () => {
          controls.autoRotate = false
        }
        controls.addEventListener('start', stopSpin)

        setState('ready')

        dispose = () => {
          cancelAnimationFrame(frame)
          watcher.disconnect()
          sizes.disconnect()
          controls.removeEventListener('start', stopSpin)
          controls.dispose()
          scene.traverse((o) => {
            const mesh = o as import('three').Mesh
            if (!mesh.isMesh) return
            mesh.geometry.dispose()
            for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
              for (const v of Object.values(m)) if (v && (v as import('three').Texture).isTexture) (v as import('three').Texture).dispose()
              m.dispose()
            }
          })
          scene.environment?.dispose()
          pmrem.dispose()
          renderer.dispose()
          canvas.remove()
        }
        if (cancelled) dispose()
      } catch {
        if (!cancelled) setState('failed')
      }
    })()

    return () => {
      cancelled = true
      dispose()
    }
  }, [])

  return (
    <div className="hero-3d" data-state={state}>
      <div ref={holder} className="hero-3d__stage" />
      {state === 'ready' && <p className="hero-3d__hint mono">Drag to rotate</p>}
      <details className="hero-3d__info">
        <summary aria-label="About this 3D model">i</summary>
        <p>
          <a href="https://sketchfab.com/3d-models/laptop-retro-571e419738a44d2e9221843bd788dc2b" target="_blank" rel="noreferrer">
            Laptop Retro
          </a>{' '}
          by Roal06r,{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
            CC BY 4.0
          </a>
        </p>
      </details>
    </div>
  )
}
