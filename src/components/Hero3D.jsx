import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'

const GOLD = '#e8c77a' // champagne gold
const PINK = '#f3dca5' // ivory gold

function Ring({ position, scale = 1, speed = 0.3, color = GOLD }) {
  const ref = useRef()
  useFrame((_, d) => { ref.current.rotation.x += d * speed; ref.current.rotation.y += d * speed * 0.6 })
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <torusGeometry args={[1, 0.08, 32, 120]} />
      <meshStandardMaterial color={color} metalness={0.9} roughness={0.18} emissive={color} emissiveIntensity={0.25} />
    </mesh>
  )
}

function Rig() {
  useFrame((state) => {
    state.camera.position.x += (state.pointer.x * 1.2 - state.camera.position.x) * 0.04
    state.camera.position.y += (state.pointer.y * 0.8 - state.camera.position.y) * 0.04
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function Hero3D() {
  return (
    <Canvas className="hero-canvas" camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={80} color="#fff1d6" />
      <pointLight position={[-6, -3, 3]} intensity={40} color={PINK} />
      <directionalLight position={[0, 4, 6]} intensity={1.2} />
      <Float speed={1.2} floatIntensity={1}>
        <group position={[5.6, 1.4, -3.5]} scale={0.8}>
          <Ring position={[0, 0, 0]} scale={1.5} speed={0.25} />
          <Ring position={[0.7, -0.4, 0.2]} scale={1.1} speed={-0.35} color="#f3dca5" />
        </group>
      </Float>
      <Sparkles count={70} scale={[16, 9, 4]} size={2.4} speed={0.3} color="#f3dca5" />
      <Rig />
    </Canvas>
  )
}
