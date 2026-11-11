import { useRef, useMemo, useLayoutEffect, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox, MeshReflectorMaterial, Sparkles, ContactShadows, OrbitControls, Float } from '@react-three/drei'
import * as THREE from 'three'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'

const mobileNow = () => window.innerWidth < 768

function wallpaper(w = 1024, h = 640) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const g = c.getContext('2d')
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  const draw = () => {
    g.fillStyle = '#07101f'; g.fillRect(0, 0, w, h)
    const r = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, h * 0.6)
    r.addColorStop(0, 'rgba(57,201,243,.3)'); r.addColorStop(0.55, 'rgba(38,89,180,.14)'); r.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = r; g.fillRect(0, 0, w, h)
    g.strokeStyle = 'rgba(132,224,255,.55)'; g.lineWidth = Math.max(2, w * 0.004)
    for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(w / 2, h / 2, h * (0.08 + i * 0.07), -0.75, 0.75); g.stroke() }
    t.needsUpdate = true
  }
  draw()
  return t
}

let _b
function brushed() {
  if (_b) return _b
  const c = document.createElement('canvas'); c.width = c.height = 512
  const g = c.getContext('2d'); g.fillStyle = '#777'; g.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 2500; i++) { const v = (90 + Math.random() * 100) | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, Math.random() * 512, 512, 1) }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2)
  return (_b = t)
}
const Alu = () => <meshPhysicalMaterial color="#aeb3ba" metalness={1} roughness={0.7} roughnessMap={brushed()} clearcoat={0.15} clearcoatRoughness={0.4} envMapIntensity={1.2} />

function Keys({ baseY = 0.125 }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(); let n = 0
    for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) { m.makeTranslation(-1.2 + c * 0.185, 0, -0.78 + r * 0.17); ref.current.setMatrixAt(n++, m) }
    ref.current.instanceMatrix.needsUpdate = true
  }, [])
  return (
    <instancedMesh ref={ref} args={[null, null, 70]} position={[0, baseY, 0]}>
      <boxGeometry args={[0.15, 0.02, 0.13]} /><meshStandardMaterial color="#0b0c0e" roughness={0.7} />
    </instancedMesh>
  )
}

function PowerButton({ open }) {
  const ref = useRef()
  useFrame(() => {
    const p = open.current
    const lift = THREE.MathUtils.smoothstep(p, 0.2, 0.36)
    ref.current.position.y = 0.13 + lift * 0.68
    ref.current.position.x = 1.22 + lift * 0.12
    ref.current.position.z = 0.78 - lift * 0.08
  })
  return (
    <group ref={ref} position={[1.22, 0.13, 0.78]}>
      <mesh><cylinderGeometry args={[0.105, 0.105, 0.035, 32]} /><meshStandardMaterial color="#141b24" metalness={0.75} roughness={0.3} /></mesh>
      <mesh position={[0, 0.02, 0]}><torusGeometry args={[0.045, 0.008, 8, 24, Math.PI * 1.6]} /><meshStandardMaterial color="#71ddff" emissive="#39c9f3" emissiveIntensity={2.2} /></mesh>
      <mesh position={[0, 0.021, 0.009]}><boxGeometry args={[0.008, 0.032, 0.008]} /><meshStandardMaterial color="#71ddff" emissive="#39c9f3" emissiveIntensity={2.2} /></mesh>
    </group>
  )
}

function ExplodedInternals({ open }) {
  const board = useRef(), processor = useRef(), battery = useRef(), fanA = useRef(), fanB = useRef(), ssd = useRef(), ram = useRef()
  useFrame(() => {
    const p = open.current
    const stagger = (start, end) => THREE.MathUtils.smoothstep(p, start, end)
    const boardLift = stagger(0.43, 0.74)
    const processorLift = stagger(0.82, 0.98)
    const batteryLift = stagger(0.35, 0.62)
    const coolingLift = stagger(0.55, 0.82)
    const ssdLift = stagger(0.65, 0.88)
    const memoryLift = stagger(0.74, 0.96)
    board.current.position.y = -0.15 + boardLift * 0.52
    processor.current.position.y = 0.13 + processorLift * 0.8
    battery.current.position.y = -0.15 + batteryLift * 0.34
    fanA.current.position.y = -0.13 + coolingLift * 0.78
    fanB.current.position.y = -0.13 + coolingLift * 0.78
    ssd.current.position.y = -0.13 + ssdLift * 0.95
    ram.current.position.y = -0.13 + memoryLift * 1.12
  })
  return (
    <>
      <group ref={board} position={[0, -0.15, -0.05]}>
        <RoundedBox args={[2.62, 0.055, 1.62]} radius={0.035} smoothness={3} castShadow>
          <meshStandardMaterial color="#153c35" metalness={0.45} roughness={0.55} />
        </RoundedBox>
        <group ref={processor} position={[-0.18, 0.13, -0.13]}>
          <RoundedBox args={[0.68, 0.085, 0.62]} radius={0.025}>
            <meshStandardMaterial color="#171c24" metalness={0.65} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, 0.045, 0]}><boxGeometry args={[0.35, 0.008, 0.28]} /><meshStandardMaterial color="#252e3b" metalness={0.75} roughness={0.2} /></mesh>
        </group>
        {[[-0.95, 0.04, -0.47], [-0.75, 0.04, 0.42], [0.35, 0.04, -0.52], [0.72, 0.04, 0.42], [1.05, 0.04, -0.25]].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}><boxGeometry args={[0.22, 0.07, 0.16]} /><meshStandardMaterial color={i % 2 ? '#202731' : '#303945'} metalness={0.55} roughness={0.3} /></mesh>
        ))}
        {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-0.96 + i * 0.18, 0.035, -0.27]}><boxGeometry args={[0.1, 0.025, 0.06]} /><meshStandardMaterial color="#c6a45e" metalness={0.7} roughness={0.25} /></mesh>)}
      </group>
      <group ref={battery} position={[0, -0.15, 0.68]}>
        <RoundedBox args={[1.38, 0.13, 0.56]} radius={0.06} smoothness={4} castShadow>
          <meshStandardMaterial color="#202a34" metalness={0.62} roughness={0.36} />
        </RoundedBox>
        {[0, 1, 2].map((i) => <mesh key={i} position={[-0.4 + i * 0.4, 0.071, 0]}><boxGeometry args={[0.32, 0.008, 0.4]} /><meshStandardMaterial color="#364450" metalness={0.4} roughness={0.4} /></mesh>)}
      </group>
      {[fanA, fanB].map((ref, i) => (
        <group key={i} ref={ref} position={[i ? 0.9 : -0.9, -0.13, -0.48]}>
          <mesh><cylinderGeometry args={[0.37, 0.37, 0.09, 40]} /><meshStandardMaterial color="#242d38" metalness={0.72} roughness={0.32} /></mesh>
          <mesh position={[0, 0.052, 0]}><torusGeometry args={[0.285, 0.018, 8, 40]} /><meshStandardMaterial color="#60cde9" metalness={0.72} roughness={0.25} emissive="#1c6177" emissiveIntensity={0.45} /></mesh>
          {Array.from({ length: 7 }, (_, blade) => <mesh key={blade} position={[0, 0.055, 0]} rotation={[0, (blade * Math.PI * 2) / 7, 0.28]}><boxGeometry args={[0.13, 0.012, 0.28]} /><meshStandardMaterial color="#65717c" metalness={0.6} roughness={0.3} /></mesh>)}
        </group>
      ))}
      <group ref={ssd} position={[0.78, -0.13, 0.05]}>
        <RoundedBox args={[0.88, 0.045, 0.3]} radius={0.025} smoothness={3}><meshStandardMaterial color="#263b32" metalness={0.45} roughness={0.4} /></RoundedBox>
        <mesh position={[0.16, 0.028, 0]}><boxGeometry args={[0.27, 0.018, 0.2]} /><meshStandardMaterial color="#252b32" metalness={0.6} roughness={0.28} /></mesh>
      </group>
      <group ref={ram} position={[-0.15, -0.13, -0.7]}>
        <RoundedBox args={[1.04, 0.045, 0.2]} radius={0.025} smoothness={3}><meshStandardMaterial color="#233a30" metalness={0.5} roughness={0.42} /></RoundedBox>
        {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-0.34 + i * 0.22, 0.03, 0]}><boxGeometry args={[0.14, 0.035, 0.13]} /><meshStandardMaterial color="#232a32" metalness={0.6} roughness={0.3} /></mesh>)}
      </group>
    </>
  )
}

export function ExplodedLaptop({ openRef }) {
  const lid = useRef(), keyboard = useRef(), keySet = useRef(), spring = useRef({ x: 0, v: 0 })
  const tex = useMemo(() => wallpaper(), [])
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05)
    const state = spring.current
    state.v += (openRef.current - state.x) * 55 * dt
    state.v *= Math.exp(-10 * dt)
    state.x += state.v * dt
    const p = THREE.MathUtils.clamp(state.x, 0, 1)
    const lidOpen = THREE.MathUtils.smoothstep(p, 0, 0.25)
    const shellLift = THREE.MathUtils.smoothstep(p, 0.24, 0.48)
    lid.current.rotation.x = -lidOpen * 2.05
    lid.current.position.y = 0.12 + shellLift * 0.78
    lid.current.position.z = -1.1 - shellLift * 0.18
    keyboard.current.position.y = 0.02 + shellLift * 0.35
    keySet.current.position.y = shellLift * 0.35
  })
  return (
    <group>
      <RoundedBox args={[3.2, 0.12, 2.2]} radius={0.05} smoothness={4} position={[0, -0.08, 0]} castShadow receiveShadow><Alu /></RoundedBox>
      <mesh position={[0, -0.145, 0]}><boxGeometry args={[2.88, 0.022, 1.95]} /><meshStandardMaterial color="#151d26" metalness={0.65} roughness={0.42} /></mesh>
      <group ref={keyboard} position={[0, 0.02, 0]}>
        <RoundedBox args={[3.13, 0.045, 2.12]} radius={0.045} smoothness={4} position={[0, 0.055, 0]} castShadow><Alu /></RoundedBox>
        <group ref={keySet}><Keys baseY={0.06} /></group>
        <RoundedBox args={[1.2, 0.012, 0.75]} radius={0.03} position={[0, 0.09, 0.62]}><meshStandardMaterial color="#353c45" metalness={0.65} roughness={0.28} /></RoundedBox>
      </group>
      <ExplodedInternals open={openRef} />
      <PowerButton open={openRef} />
      <mesh position={[0, -0.13, -1.1]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.045, 0.045, 2.6, 24]} /><meshStandardMaterial color="#2a343f" metalness={0.9} roughness={0.3} /></mesh>
      <group ref={lid} position={[0, 0.12, -1.1]}>
        <RoundedBox args={[3.2, 0.08, 2.2]} radius={0.04} smoothness={4} position={[0, 0.04, 1.1]} castShadow><Alu /></RoundedBox>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.002, 1.1]}><planeGeometry args={[3.1, 2.1]} /><meshStandardMaterial color="#07101f" roughness={0.2} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.004, 1.13]}>
          <planeGeometry args={[2.95, 1.85]} />
          <meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.4} roughness={0.15} />
        </mesh>
      </group>
    </group>
  )
}

// Lid angle is driven by a damped spring chasing openRef (scroll) -> smooth, slightly springy, perfectly reversible.
export function Laptop({ openRef, fixed }) {
  const lid = useRef(), mat = useRef(), glow = useRef(), hingeLight = useRef()
  const tex = useMemo(() => wallpaper(), [])
  const s = useRef({ x: fixed ?? 0, v: 0 })
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05)
    const target = fixed ?? openRef.current, st = s.current
    st.v += (target - st.x) * 40 * dt; st.v *= Math.exp(-9 * dt); st.x += st.v * dt
    const opening = THREE.MathUtils.smoothstep(st.x, 0, 1)
    lid.current.rotation.x = -opening * 1.98
    mat.current.emissiveIntensity = THREE.MathUtils.lerp(0.12, 1.15, opening)
    glow.current.intensity = opening * 4
    hingeLight.current.intensity = opening * 1.8
  })
  return (
    <group>
      <RoundedBox args={[3.2, 0.12, 2.2]} radius={0.05} smoothness={4} position={[0, 0.06, 0]} castShadow receiveShadow><Alu /></RoundedBox>
      <Keys />
      <mesh position={[0, 0.12, -1.1]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 2.6, 24]} /><meshStandardMaterial color="#1a1c20" metalness={0.9} roughness={0.4} /></mesh>
      <pointLight ref={hingeLight} position={[0, 0.2, -1.1]} color="#39c9f3" distance={3.5} intensity={0} />
      {[[-1.4, -0.9], [1.4, -0.9], [-1.4, 0.9], [1.4, 0.9]].map(([x, z]) => <mesh key={x + '' + z} position={[x, 0.008, z]}><cylinderGeometry args={[0.07, 0.07, 0.016, 16]} /><meshStandardMaterial color="#0a0a0a" roughness={0.9} /></mesh>)}
      <RoundedBox args={[1.2, 0.006, 0.75]} radius={0.03} position={[0, 0.123, 0.62]}><meshStandardMaterial color="#2a2d33" metalness={0.6} roughness={0.3} /></RoundedBox>
      <group ref={lid} position={[0, 0.12, -1.1]}>
        <RoundedBox args={[3.2, 0.08, 2.2]} radius={0.04} smoothness={4} position={[0, 0.04, 1.1]} castShadow><Alu /></RoundedBox>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.002, 1.1]}><planeGeometry args={[3.1, 2.1]} /><meshStandardMaterial color="#0a1229" roughness={0.2} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.004, 1.13]}>
          <planeGeometry args={[2.95, 1.85]} />
          <meshStandardMaterial ref={mat} map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0} roughness={0.15} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.0045, 2.1]}><circleGeometry args={[0.025, 16]} /><meshStandardMaterial color="#111" /></mesh>
        <pointLight ref={glow} position={[0, -0.6, 1.1]} color="#f3e2b0" distance={7} intensity={0} />
      </group>
    </group>
  )
}

function Studio() {
  return (
    <Environment resolution={256}>
      <group rotation={[-Math.PI / 3, 0, 1]}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -5]} scale={[10, 6, 1]} />
        <Lightformer form="rect" intensity={2} color="#b4d8eb" position={[-6, 1, 2]} scale={[3, 7, 1]} />
        <Lightformer form="rect" intensity={2} color="#39c9f3" position={[6, 2, -2]} scale={[3, 7, 1]} />
        <Lightformer form="ring" intensity={3} position={[0, 3, 5]} scale={4} />
      </group>
    </Environment>
  )
}

function Rig({ open, mobile }) {
  useFrame(({ camera, clock, gl }) => {
    const p = open.current
    const t = clock.elapsedTime
    const intro = 1 - Math.pow(1 - Math.min(t / 5, 1), 3)
    const a = (1 - intro) * 1.1 + t * 0.055
    const r = (mobile ? 7.8 : 7.6) - p * 1.4, y = (mobile ? 3.35 : 3.65) + p * 0.45
    camera.position.set(Math.sin(a) * r, y, Math.cos(a) * r)
    camera.lookAt(0, 0.45 + p * 0.65, 0)
  })
  return null
}

export default function HeroScene() {
  const open = useRef(0), mobile = mobileNow()
  const [run, setRun] = useState(true)
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('hero-scroll')
      if (hero) {
        const range = Math.max(hero.offsetHeight - window.innerHeight, 1)
        open.current = THREE.MathUtils.clamp(-hero.getBoundingClientRect().top / range, 0, 1)
      } else {
        open.current = 1
      }
      setRun(window.scrollY < window.innerHeight * 4)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [])
  return (
    <div className="fixed inset-0 z-0">
      <Canvas shadows frameloop={run ? 'always' : 'never'} dpr={[1, mobile ? 1.2 : 1.5]} camera={{ fov: mobile ? 64 : 35, position: [0, 3.5, 9] }}>
        <color attach="background" args={['#070b12']} />
        <fog attach="fog" args={['#070b12', 9, 24]} />
        <Studio />
        <spotLight position={[4, 7, 4]} angle={0.4} penumbra={1} intensity={130} color="#cfe6ff" castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-5, 2, -3]} color="#2b4a9a" intensity={60} />
        <pointLight position={[5, 1.5, -4]} color="#39c9f3" intensity={45} />
        <Rig open={open} mobile={mobile} />
        <Float speed={0.8} rotationIntensity={0.025} floatIntensity={0.12}>
          <group position={[0, 0.25, 0]} scale={mobile ? 0.68 : 1}><ExplodedLaptop openRef={open} /></group>
        </Float>
        <ContactShadows position={[0, 0.01, 0]} opacity={0.6} blur={2.5} far={3} scale={12} />
        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[60, 60]} />
          {mobile
            ? <meshStandardMaterial color="#05070a" metalness={0.8} roughness={0.4} />
            : <MeshReflectorMaterial blur={[160, 40]} resolution={256} mixBlur={1} mixStrength={22} mirror={0.48} roughness={1} depthScale={1} minDepthThreshold={0.4} maxDepthThreshold={1.4} color="#07090d" metalness={0.55} />}
        </mesh>
        <Sparkles count={mobile ? 28 : 72} scale={[14, 6, 14]} size={1.5} speed={0.2} color="#83d8f6" position={[0, 3, 0]} />
        {!mobile && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.5} luminanceThreshold={0.85} mipmapBlur />
            <Vignette darkness={0.6} offset={0.3} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  )
}

/* ---------- Featured product models (procedural; swap for GLB via useGLTF) ---------- */
function Tower() {
  return (
    <group rotation={[0, -0.5, 0]} scale={0.8}>
      <RoundedBox args={[1.2, 2.6, 2.2]} radius={0.08} smoothness={4}><meshStandardMaterial color="#15181d" metalness={0.8} roughness={0.3} /></RoundedBox>
      <mesh position={[0.61, 0, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[2, 2.3]} /><meshStandardMaterial color="#0a2236" transparent opacity={0.45} metalness={1} roughness={0.05} /></mesh>
      {[0.8, 0, -0.8].map((y) => (
        <mesh key={y} position={[0, y, 1.11]}><torusGeometry args={[0.32, 0.04, 16, 48]} /><meshStandardMaterial color="#c9a84c" emissive="#c9a84c" emissiveIntensity={2} /></mesh>
      ))}
    </group>
  )
}
function Phone() {
  const t = useMemo(() => wallpaper(512, 1024), [])
  return (
    <group rotation={[0, -0.4, 0]} scale={1.2}>
      <RoundedBox args={[1.1, 2.3, 0.12]} radius={0.14} smoothness={6}><Alu /></RoundedBox>
      <mesh position={[0, 0, 0.062]}><planeGeometry args={[1, 2.2]} /><meshStandardMaterial map={t} emissiveMap={t} emissive="#fff" emissiveIntensity={0.9} roughness={0.2} /></mesh>
      <RoundedBox args={[0.5, 0.5, 0.05]} radius={0.1} position={[-0.25, 0.85, -0.08]}><meshStandardMaterial color="#1b1e23" metalness={0.9} roughness={0.2} /></RoundedBox>
    </group>
  )
}
function Monitor() {
  const t = useMemo(() => wallpaper(1024, 640), [])
  return (
    <group rotation={[0, -0.3, 0]} scale={0.9} position={[0, 0.2, 0]}>
      <RoundedBox args={[3, 1.95, 0.14]} radius={0.08} smoothness={5} castShadow>
        <meshStandardMaterial color="#11151d" metalness={0.72} roughness={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.073]}>
        <planeGeometry args={[2.82, 1.77]} />
        <meshStandardMaterial map={t} emissiveMap={t} emissive="#fff" emissiveIntensity={0.8} roughness={0.18} />
      </mesh>
      <RoundedBox args={[0.16, 0.8, 0.14]} radius={0.04} position={[0, -1.32, 0]}><Alu /></RoundedBox>
      <RoundedBox args={[1.25, 0.09, 0.62]} radius={0.04} position={[0, -1.76, 0.08]}><Alu /></RoundedBox>
    </group>
  )
}
const MODELS = {
  laptop: () => <group scale={0.75} position={[0, -0.5, 0]} rotation={[0, -0.5, 0]}><Laptop fixed={1} /></group>,
  tower: Tower, monitor: Monitor, phone: Phone,
}

export function ProductViewer({ id }) {
  const host = useRef(), [active, setActive] = useState(false)
  const M = MODELS[id]
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.1 })
    observer.observe(host.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={host} className="h-full w-full">
      <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.5]} camera={{ position: [0, 1.2, 6], fov: 40 }}>
        <Studio />
        <pointLight position={[-4, 2, 3]} color="#b4d8eb" intensity={40} />
        <pointLight position={[4, 3, -3]} color="#39c9f3" intensity={40} />
        <Float speed={1.5} floatIntensity={0.4} rotationIntensity={0.1}><M /></Float>
        <ContactShadows position={[0, -1.6, 0]} opacity={0.5} blur={2.5} scale={8} far={3} />
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={1.2} minPolarAngle={0.9} maxPolarAngle={1.9} />
      </Canvas>
    </div>
  )
}
