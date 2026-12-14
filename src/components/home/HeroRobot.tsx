'use client'

import { useEffect, useRef, useState } from 'react'
import { asset } from '@/lib/site'

/**
 * The 3D robot in the hero. It plays the animation that ships with the model,
 * says hello for a few seconds, and can be dragged to turn in any direction.
 * The greeting arrives word by word and is also spoken with the browser's own
 * speech voice. Browsers only allow sound after the visitor has clicked or
 * tapped, so the voice plays on load where that is allowed, otherwise on the visitor's first
 * tap, click or key press. On its own it speaks once per visit; a click on the
 * robot always replays it.
 *
 * three.js is loaded only in the browser and only when this component mounts,
 * so it stays out of the first page load. The page keeps scrolling normally:
 * zoom is off, and on touch screens a vertical swipe still scrolls the page.
 *
 * Model: "Cute Home Robot" by Yandrack, CC BY 4.0 (credited in the small info tip).
 */
const GREETING = 'Hi, welcome! Glad you stopped by.'

/** The most natural English voice this device offers; the default one is often robotic. */
const VOICES = [/natural|neural/i, /^Google US English$/, /^Samantha/, /^Ava/, /^Allison/, /^Google UK English Female$/, /^Karen/, /^Microsoft (Aria|Jenny|Zira)/]
function pickVoice(all: SpeechSynthesisVoice[]) {
  const english = all.filter((v) => v.lang.toLowerCase().startsWith('en'))
  for (const want of VOICES) {
    const hit = english.find((v) => want.test(v.name) && v.lang.toLowerCase().startsWith('en-us')) ?? english.find((v) => want.test(v.name))
    if (hit) return hit
  }
  return english.find((v) => v.lang.toLowerCase().startsWith('en-us')) ?? english[0]
}

export function HeroRobot() {
  const holder = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [hello, setHello] = useState(false)
  const [round, setRound] = useState(0)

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
        canvas.setAttribute('aria-label', 'Animated 3D model of a small friendly robot. Drag to rotate it.')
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
        // Let a vertical swipe scroll the page on phones; a sideways drag turns the model.
        canvas.style.touchAction = 'pan-y'

        const gltf = await new GLTFLoader().loadAsync(asset('/models/cute_home_robot.glb'))
        if (cancelled) return
        const model = gltf.scene
        model.updateMatrixWorld(true)
        // Precise bounds: the rough ones are far too large for a rigged model.
        const box = new THREE.Box3().setFromObject(model, true)
        const size = box.getSize(new THREE.Vector3())
        const centre = box.getCenter(new THREE.Vector3())
        model.position.sub(centre) // spin around its own middle
        scene.add(model)

        // The animation that comes with the model, on a loop.
        const mixer = new THREE.AnimationMixer(model)
        if (!calm) for (const clip of gltf.animations) mixer.clipAction(clip).play()
        const clock = new THREE.Clock()

        // Frame the robot by its height. The floor plate under it is much wider
        // than the robot and fades out, so it is left to run off the edges.
        const radius = size.y * 0.98
        const distance = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2))
        camera.position.set(distance * 0.42, distance * 0.3, distance * 0.86)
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
          mixer.update(Math.min(clock.getDelta(), 0.1))
          controls.update()
          renderer.render(scene, camera)
          frame = visible ? requestAnimationFrame(tick) : 0
        }
        // The first hello waits until the robot is actually on screen (on phones it sits below the text).
        let hi = 0
        let greeted = false
        let sayHello = () => {}
        const watcher = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          if (entry.intersectionRatio >= 0.5 && !greeted) {
            greeted = true
            hi = window.setTimeout(() => sayHello(), 500)
          }
          if (visible && !frame) {
            clock.getDelta() // drop the time spent off screen
            frame = requestAnimationFrame(tick)
          }
        }, { threshold: [0, 0.5] })

        let showing = false
        let spoken = false
        let bye = 0
        // Spoken on its own once per visit, never again on scroll. A click on the robot always replays it.
        const heard = () => {
          try {
            return sessionStorage.getItem('robot-hello') === '1'
          } catch {
            return spoken
          }
        }
        const speak = (asked = false) => {
          try {
            const voice = window.speechSynthesis
            if (!voice || (!asked && (spoken || heard()))) return
            voice.cancel()
            const line = new SpeechSynthesisUtterance(GREETING)
            line.lang = 'en-US'
            const best = pickVoice(voice.getVoices())
            if (best) line.voice = best
            line.pitch = 1.08
            line.rate = 0.98
            line.onstart = () => {
              spoken = true
              try {
                sessionStorage.setItem('robot-hello', '1')
              } catch {
                // Private mode: the in-page flag above still holds.
              }
            }
            voice.speak(line)
          } catch {
            // No speech support: the written greeting is enough.
          }
        }
        window.speechSynthesis?.getVoices() // start loading the voice list early
        const greet = (asked = false) => {
          showing = true
          setRound((n) => n + 1)
          setHello(true)
          window.clearTimeout(bye)
          bye = window.setTimeout(() => {
            showing = false
            setHello(false)
          }, 5600)
          speak(asked)
        }
        // A click on the robot (not a drag) plays the hello again, with sound.
        let downX = 0
        let downY = 0
        const down = (e: PointerEvent) => {
          downX = e.clientX
          downY = e.clientY
        }
        const click = (e: MouseEvent) => {
          if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) greet(true)
        }
        canvas.addEventListener('pointerdown', down)
        canvas.addEventListener('click', click)
        // Browsers hold the voice back until the visitor's first tap, click or key press.
        // That first one, anywhere on the page, releases the hello if the robot is still on screen.
        const unlock = (e: Event) => {
          if (spoken || heard()) return stopUnlock()
          if (e.target === canvas || !visible) return
          stopUnlock()
          greet()
        }
        const stopUnlock = () => {
          window.removeEventListener('pointerup', unlock, true)
          window.removeEventListener('keydown', unlock, true)
        }
        window.addEventListener('pointerup', unlock, true)
        window.addEventListener('keydown', unlock, true)

        setState('ready')
        sayHello = () => greet()
        watcher.observe(el)

        dispose = () => {
          cancelAnimationFrame(frame)
          watcher.disconnect()
          sizes.disconnect()
          window.clearTimeout(bye)
          window.clearTimeout(hi)
          stopUnlock()
          canvas.removeEventListener('pointerdown', down)
          canvas.removeEventListener('click', click)
          window.speechSynthesis?.cancel()
          mixer.stopAllAction()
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
      <p key={round} className="hero-3d__hello" data-show={hello} aria-hidden={!hello}>
        <b>Hi,</b> <b>welcome!</b> <span>Glad you stopped by.</span>
      </p>
      <details className="hero-3d__info">
        <summary aria-label="About this 3D model">i</summary>
        <p>
          <a href="https://sketchfab.com/3d-models/cute-home-robot-7b75f204eb3e42b6babd883773e0789d" target="_blank" rel="noreferrer">
            Cute Home Robot
          </a>{' '}
          by Yandrack,{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
            CC BY 4.0
          </a>
        </p>
      </details>
    </div>
  )
}
