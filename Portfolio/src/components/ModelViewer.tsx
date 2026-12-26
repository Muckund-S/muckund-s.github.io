import { Minus, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type Controls = {
  zoom: (factor: number) => void
  reset: () => void
  setCutaway: (on: boolean) => void
}

/**
 * Rotatable 3D model. The poster image shows until the model is ready, and stays
 * if WebGL or the download fails. three.js and the .glb load only when the viewer
 * is near the screen. The scroll wheel and vertical swipes still scroll the page.
 *
 * Expects a meshopt-compressed .glb in public/models/. If it has a node named
 * "wedge", the Cutaway button hides that node to show the inside.
 */
export function ModelViewer({ file, title, poster }: { file: string; title: string; poster: string }) {
  const host = useRef<HTMLDivElement>(null)
  const controls = useRef<Controls | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [hasCutaway, setHasCutaway] = useState(false)
  const [cutaway, setCutaway] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let disposed = false
    let cleanup = () => {}

    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        near.disconnect()
        start(el).catch((err) => {
          console.error('3D model failed to load', err)
          cleanup()
          if (!disposed) setStatus('failed')
        })
      },
      { rootMargin: '300px' },
    )
    near.observe(el)

    async function start(el: HTMLDivElement) {
      const [THREE, { GLTFLoader }, { OrbitControls }, { RoomEnvironment }, { MeshoptDecoder }] =
        await Promise.all([
          import('three'),
          import('three/examples/jsm/loaders/GLTFLoader.js'),
          import('three/examples/jsm/controls/OrbitControls.js'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
          import('three/examples/jsm/libs/meshopt_decoder.module.js'),
        ])
      if (disposed) return

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 200)
      const orbit = new OrbitControls(camera, renderer.domElement)
      let frame = 0
      let visible = true
      const cleanups: (() => void)[] = []
      cleanup = () => {
        cancelAnimationFrame(frame)
        cleanups.forEach((fn) => fn())
        controls.current = null
        orbit.dispose()
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            o.geometry.dispose()
            o.material.dispose()
          }
        })
        scene.environment?.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      const pmrem = new THREE.PMREMGenerator(renderer)
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
      scene.environmentIntensity = 0.42
      pmrem.dispose()
      const key = new THREE.DirectionalLight(0xffffff, 1.1)
      key.position.set(-6, 9, 9)
      scene.add(key)

      const gltf = await new GLTFLoader()
        .setMeshoptDecoder(MeshoptDecoder)
        .loadAsync(`/models/${file}`)
      if (disposed) {
        cleanup()
        return
      }
      scene.add(gltf.scene)
      const wedge = gltf.scene.getObjectByName('wedge')
      const sphere = new THREE.Box3().setFromObject(gltf.scene).getBoundingSphere(new THREE.Sphere())

      const canvas = renderer.domElement
      canvas.className = 'absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing'
      canvas.tabIndex = 0
      canvas.setAttribute('role', 'img')
      canvas.setAttribute('aria-label', `3D model of ${title}. Use the arrow keys to rotate it.`)

      const direction = new THREE.Vector3(-0.77, 0.3, 0.6).normalize()
      /** Camera distance that fits a long model from any side, whatever the frame's shape. */
      const fitDistance = () => {
        const v = THREE.MathUtils.degToRad(camera.fov / 2)
        const h = Math.atan(Math.tan(v) * camera.aspect)
        return (sphere.radius * 0.7) / Math.sin(Math.min(v, h))
      }
      const reset = () => {
        orbit.target.copy(sphere.center)
        camera.position.copy(sphere.center).addScaledVector(direction, fitDistance())
        orbit.update()
      }
      const zoom = (factor: number) => {
        const offset = camera.position.clone().sub(orbit.target)
        offset.setLength(
          THREE.MathUtils.clamp(offset.length() * factor, orbit.minDistance, orbit.maxDistance),
        )
        camera.position.copy(orbit.target).add(offset)
        orbit.update()
      }

      orbit.enablePan = false
      orbit.enableZoom = false
      orbit.enableDamping = true
      orbit.minDistance = sphere.radius * 1.15
      orbit.maxDistance = sphere.radius * 12
      orbit.autoRotate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      orbit.autoRotateSpeed = 0.8
      // OrbitControls blocks all touch scrolling by default; keep vertical swipes for the page.
      canvas.style.touchAction = 'pan-y'

      // Draw only while something moves: orbit.update() is true until damping settles.
      const draw = () => {
        frame = 0
        const moving = orbit.update()
        renderer.render(scene, camera)
        if ((moving || orbit.autoRotate) && visible) requestDraw()
      }
      const requestDraw = () => {
        if (!frame && visible) frame = requestAnimationFrame(draw)
      }
      orbit.addEventListener('change', requestDraw)
      orbit.addEventListener('start', () => {
        orbit.autoRotate = false
        requestDraw()
      })

      const onKey = (e: KeyboardEvent) => {
        const turn = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
        if (!turn) return
        e.preventDefault()
        orbit.autoRotate = false
        const s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(orbit.target))
        s.theta += turn[0] * 0.12
        s.phi += turn[1] * 0.12
        s.makeSafe()
        camera.position.setFromSpherical(s).add(orbit.target)
        orbit.update()
      }
      canvas.addEventListener('keydown', onKey)

      let fitted = 0
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el
        if (!w || !h) return
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        // Keep the visitor's zoom level when the frame changes shape.
        const fit = fitDistance()
        if (fitted) zoom(fit / fitted)
        fitted = fit
        renderer.render(scene, camera)
      }
      el.prepend(canvas)
      resize()
      reset()
      const resizes = new ResizeObserver(resize)
      resizes.observe(el)
      const onScreen = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        requestDraw()
      })
      onScreen.observe(el)
      cleanups.push(() => resizes.disconnect(), () => onScreen.disconnect())

      controls.current = {
        zoom: (factor) => {
          orbit.autoRotate = false
          zoom(factor)
        },
        reset: () => {
          orbit.autoRotate = false
          reset()
        },
        setCutaway: (on) => {
          if (wedge) wedge.visible = !on
          requestDraw()
        },
      }
      draw()
      setHasCutaway(Boolean(wedge))
      setStatus('ready')
    }

    return () => {
      disposed = true
      near.disconnect()
      cleanup()
    }
  }, [file, title])

  const button =
    'grid h-10 min-w-10 place-items-center rounded-full border border-white/15 bg-ink-950/70 text-sm font-medium text-steel-100 backdrop-blur hover:bg-white hover:text-ink-950'

  return (
    <figure className="mt-8" data-nozoom>
      <div className="relative">
        <div
          ref={host}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_center,#f7f7f7,#d6d6d6)] sm:aspect-[16/10]"
        >
          {status !== 'ready' && (
            <img src={poster} alt={title} className="absolute inset-0 h-full w-full !cursor-default object-cover" />
          )}
        </div>
        {/* Below the model on phones, over its bottom edge on wider screens. */}
        {status !== 'failed' && (
          <div
            className={`mt-3 flex items-center justify-between gap-2 sm:absolute sm:inset-x-3 sm:bottom-3 sm:mt-0 ${status === 'ready' ? '' : 'invisible'}`}
          >
            {hasCutaway ? (
              <button
                type="button"
                aria-pressed={cutaway}
                onClick={() => {
                  controls.current?.setCutaway(!cutaway)
                  setCutaway(!cutaway)
                }}
                className={`${button} px-4 ${cutaway ? '!bg-sky-400 !text-ink-950' : ''}`}
              >
                Cutaway
              </button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <button type="button" aria-label="Zoom out" className={button} onClick={() => controls.current?.zoom(1.25)}>
                <Minus size={18} />
              </button>
              <button type="button" aria-label="Zoom in" className={button} onClick={() => controls.current?.zoom(0.8)}>
                <Plus size={18} />
              </button>
              <button type="button" aria-label="Reset view" className={button} onClick={() => controls.current?.reset()}>
                <RotateCcw size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-sm text-steel-400" aria-live="polite">
        {status === 'loading' && 'Loading the 3D model…'}
        {status === 'failed' && 'The 3D model could not load in this browser, so this is a picture of it.'}
        {status === 'ready' &&
          `Drag to rotate.${hasCutaway ? ' Press Cutaway to see inside.' : ''}`}
      </figcaption>
    </figure>
  )
}
