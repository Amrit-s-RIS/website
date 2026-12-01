import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useDracoGltf } from './gltf'

/** Built by scripts/rov-to-glb.mjs from the Onshape export. Y-up, metres. */
export const ROV_URL = '/models/rov.glb'

export type RovProps = {
  frameloop: 'always' | 'never' | 'demand'
  zoom: React.RefObject<number>
  animate: boolean
}

function Environment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.environmentIntensity = 0.42
    return () => {
      env.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

function Rov({ zoom, animate }: Omit<RovProps, 'frameloop'>) {
  const gltf = useDracoGltf(ROV_URL)
  const { camera, gl, invalidate } = useThree()
  const controls = useRef<OrbitControls | null>(null)
  const idle = useRef(0)
  const tmp = useMemo(() => new THREE.Vector3(), [])

  // Own copy with its own materials; fit to a unit-ish size.
  const { object, radius } = useMemo(() => {
    const o = gltf.scene.clone(true)
    o.traverse((c) => {
      const m = c as THREE.Mesh
      if (!m.isMesh) return
      const mat = (m.material as THREE.MeshStandardMaterial).clone()
      mat.envMapIntensity = 0.9
      m.material = mat
    })
    const box = new THREE.Box3().setFromObject(o)
    const sphere = box.getBoundingSphere(new THREE.Sphere())
    o.position.sub(sphere.center)
    return { object: o, radius: sphere.radius }
  }, [gltf])

  useEffect(() => {
    const c = new OrbitControls(camera, gl.domElement)
    c.enablePan = false
    c.enableZoom = false
    c.enableDamping = true
    c.dampingFactor = 0.08
    c.rotateSpeed = 0.8
    c.minPolarAngle = 0.35
    c.maxPolarAngle = 2.1
    c.autoRotateSpeed = 0.9
    c.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE }
    if (window.matchMedia('(pointer: coarse)').matches) c.enableZoom = true
    const reset = () => {
      idle.current = 0
      c.autoRotate = false
    }
    c.addEventListener('start', reset)
    c.addEventListener('change', () => invalidate())
    controls.current = c
    return () => {
      c.removeEventListener('start', reset)
      c.dispose()
    }
  }, [camera, gl, invalidate])

  useFrame((_, dt) => {
    const c = controls.current
    if (!c) return
    idle.current += Math.min(dt, 0.05)
    c.autoRotate = animate && idle.current > 1.5
    // Modest framing: the whole robot with room around it.
    const dist = radius * 3.1 * (zoom.current ?? 1)
    tmp.copy(camera.position).sub(c.target).setLength(dist)
    camera.position.copy(c.target).add(tmp)
    c.update()
  })

  return <primitive object={object} />
}

export default function RovScene({ frameloop, ...rest }: RovProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={frameloop}
      camera={{ fov: 30, position: [0.85, 0.1, 0.9], near: 0.02, far: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0, touchAction: 'pan-y' }}
    >
      <Environment />
      <hemisphereLight args={['#c8e6e6', '#03090c', 0.95]} />
      <directionalLight position={[1.2, 4, 2.4]} intensity={2.6} color="#f1f7f4" />
      <directionalLight position={[-3, 1.4, -2.2]} intensity={1.5} color="#7fc3cb" />
      <directionalLight position={[2.2, -1.6, 2.8]} intensity={0.5} color="#a9c2c4" />
      <Suspense fallback={null}>
        <Rov {...rest} />
      </Suspense>
    </Canvas>
  )
}
