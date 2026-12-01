import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import Vortex, { type PointerState } from './Vortex'
import { buildRig, useFloatGltf } from './floatRig'

export type HeroSceneProps = {
  frameloop: 'always' | 'never' | 'demand'
  animate: boolean
  compact: boolean
  pointer: React.RefObject<PointerState>
  /** 0 at the top of the page → 1 once the hero has scrolled away. */
  sink: React.RefObject<number>
  onReady?: () => void
}

/** Soft studio reflections without any network fetch (no HDR files). */
function Environment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.environmentIntensity = 0.32
    return () => {
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

/** Where the float sits: centred above the text on phones and portrait
 *  screens; otherwise right of the name, kept ~0.3 units in from the edge. */
function useFloatX(compact: boolean) {
  const width = useThree((s) => s.viewport.width)
  return compact ? 0 : Math.min(0.88, width / 2 - 0.3)
}

function HeroFloat({ pointer, sink, animate, compact, onReady }: Omit<HeroSceneProps, 'frameloop'>) {
  const gltf = useFloatGltf()
  const rig = useMemo(() => buildRig(gltf.scene), [gltf])
  const group = useRef<THREE.Group>(null)
  const spring = useRef({ x: 0, y: 0, vx: 0, vy: 0 })
  const t = useRef(0)
  const x = useFloatX(compact)

  useEffect(() => {
    onReady?.()
  }, [onReady])

  const base = compact ? { x, y: 0.34, s: 1.55 } : { x, y: 0.02, s: 2.35 }

  useFrame((_, dtRaw) => {
    const g = group.current
    if (!g) return
    const dt = Math.min(dtRaw, 0.05)
    if (animate) t.current += dt
    const p = pointer.current
    const s = spring.current
    // Springy lean toward the cursor, like a current pushing the hull.
    const k = 14
    const c = 2 * Math.sqrt(k) * 0.8
    s.vx += (k * (p.x - s.x) - c * s.vx) * dt
    s.vy += (k * (p.y - s.y) - c * s.vy) * dt
    s.x += s.vx * dt
    s.y += s.vy * dt
    const down = sink.current ?? 0
    // Rises into view once loaded, then holds depth: a slow bob and turn.
    const intro = animate ? 1 - Math.pow(1 - Math.min(1, t.current / 1.9), 3) : 1
    g.position.set(base.x + s.x * 0.05, base.y + Math.sin(t.current * 0.85) * 0.025 - down * 1.1 - (1 - intro) * 0.9, 0)
    g.rotation.set(s.y * 0.12 + down * 0.25, t.current * 0.16 + s.x * 0.35, -s.x * 0.16)
  })

  return (
    <group ref={group} scale={base.s}>
      <primitive object={rig.root} />
    </group>
  )
}

/** The whirlpool, centred on the float. */
function Water({ compact, pointer, sink, animate }: Pick<HeroSceneProps, 'compact' | 'pointer' | 'sink' | 'animate'>) {
  const x = useFloatX(compact)
  return <Vortex count={compact ? 3200 : 9000} pointer={pointer} sink={sink} animate={animate} x={x} />
}

function Lights() {
  return (
    <>
      <hemisphereLight args={['#bfe2e4', '#02080a', 0.85]} />
      {/* Surface light from above */}
      <directionalLight position={[0.6, 5, 2.2]} intensity={2.4} color="#eef7f4" />
      {/* Cool rim from behind, separates the hull from the water */}
      <directionalLight position={[-3.2, 1.2, -2.6]} intensity={1.6} color="#7fc3cb" />
      <directionalLight position={[2.5, -1.5, 3]} intensity={0.35} color="#9fb9bd" />
    </>
  )
}

export default function HeroScene({ frameloop, animate, compact, pointer, sink, onReady }: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, compact ? 1.5 : 1.75]}
      frameloop={frameloop}
      camera={{ fov: 32, position: [0, 0.04, 3.4], near: 0.05, far: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden="true"
    >
      <Environment />
      <Lights />
      <Water compact={compact} pointer={pointer} sink={sink} animate={animate} />
      <Suspense fallback={null}>
        <HeroFloat pointer={pointer} sink={sink} animate={animate} compact={compact} onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
