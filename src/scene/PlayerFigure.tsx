import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line, RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'

function PlayerFigure({ onOpen }: { onOpen: () => void }) {
  const figureRef = useRef<THREE.Group>(null)
  const isHovered = useRef(false)
  const idleTime = useRef(0)

  useFrame((_, delta) => {
    if (!figureRef.current) return
    idleTime.current += delta
    figureRef.current.rotation.y = Math.sin(idleTime.current * 0.55) * 0.035
    const targetScale = isHovered.current ? 1.06 : 1
    const scale = THREE.MathUtils.damp(figureRef.current.scale.x, targetScale, 8, delta)
    figureRef.current.scale.setScalar(scale)
  })

  const setHover = (hovered: boolean) => {
    isHovered.current = hovered
    document.body.style.cursor = hovered ? 'pointer' : 'auto'
  }

  return (
    <group
      ref={figureRef}
      position={[5, 0.1, 0.45]}
      onClick={(event) => {
        event.stopPropagation()
        onOpen()
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        setHover(true)
      }}
      onPointerOut={() => setHover(false)}
    >
      <mesh position={[0, 1.08, 0]} castShadow>
        <capsuleGeometry args={[0.17, 0.36, 4, 10]} />
        <meshStandardMaterial color="#9b684e" roughness={0.84} />
      </mesh>
      <mesh position={[0, 1.43, 0]} castShadow>
        <capsuleGeometry args={[0.255, 0.3, 6, 16]} />
        <meshStandardMaterial color="#274b77" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.22, 0]} castShadow>
        <capsuleGeometry args={[0.29, 0.22, 4, 12]} />
        <meshStandardMaterial color="#203e65" roughness={0.76} />
      </mesh>
      <mesh position={[0, 1.03, 0]}>
        <boxGeometry args={[0.4, 0.035, 0.33]} />
        <meshStandardMaterial color="#e7e1d8" roughness={0.72} />
      </mesh>
      <mesh position={[0, 1.77, 0.012]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.105, 0.018, 8, 24]} />
        <meshStandardMaterial color="#e7e1d8" roughness={0.72} />
      </mesh>
      <mesh position={[-0.204, 1.43, 0.113]} rotation={[0, 0, -0.08]}>
        <boxGeometry args={[0.028, 0.48, 0.018]} />
        <meshBasicMaterial color="#e7e1d8" />
      </mesh>
      <mesh position={[0.204, 1.43, 0.113]} rotation={[0, 0, 0.08]}>
        <boxGeometry args={[0.028, 0.48, 0.018]} />
        <meshBasicMaterial color="#e7e1d8" />
      </mesh>
      <Text
        position={[0, 1.48, 0.258]}
        fontSize={0.15}
        color="#df9574"
        anchorX="center"
        anchorY="middle"
        raycast={() => {}}
      >
        08
      </Text>
      <mesh position={[0, 1.015, 0.18]}>
        <sphereGeometry args={[0.018, 10, 8]} />
        <meshStandardMaterial color="#bd694b" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.91, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.075, 0.18, 16]} />
        <meshStandardMaterial color="#9b684e" roughness={0.84} />
      </mesh>
      <mesh position={[0, 2.08, 0]} castShadow>
        <sphereGeometry args={[0.29, 32, 28]} />
        <meshStandardMaterial color="#9b684e" roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.11, -0.045]} scale={[1, 0.88, 0.86]} castShadow>
        <sphereGeometry args={[0.29, 32, 20]} />
        <meshStandardMaterial color="#38251f" roughness={0.84} />
      </mesh>
      <mesh
        position={[0.055, 2.285, 0.15]}
        rotation={[0.08, -0.18, 0.12]}
        scale={[1.35, 0.48, 0.62]}
        castShadow
      >
        <sphereGeometry args={[0.17, 24, 16]} />
        <meshStandardMaterial color="#493027" roughness={0.78} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={`face-${side}`}>
          <mesh position={[side * 0.285, 2.045, 0]} castShadow>
            <sphereGeometry args={[0.075, 20, 16]} />
            <meshStandardMaterial color="#9b684e" roughness={0.84} />
          </mesh>
          <mesh position={[side * 0.095, 2.105, 0.256]}>
            <sphereGeometry args={[0.063, 20, 16]} />
            <meshStandardMaterial color="#f1ece3" roughness={0.45} />
          </mesh>
          <mesh position={[side * 0.095, 2.105, 0.309]}>
            <sphereGeometry args={[0.039, 18, 14]} />
            <meshStandardMaterial color="#302723" roughness={0.5} />
          </mesh>
          <mesh position={[side * 0.095 - 0.012, 2.123, 0.342]}>
            <sphereGeometry args={[0.012, 12, 10]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh
            position={[side * 0.095, 2.195, 0.25]}
            rotation={[0, 0, Math.PI / 2 + side * 0.12]}
          >
            <capsuleGeometry args={[0.024, 0.11, 4, 8]} />
            <meshStandardMaterial color="#38251f" roughness={0.82} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.035, 0.281]}>
        <sphereGeometry args={[0.042, 16, 12]} />
        <meshStandardMaterial color="#7e4e3b" roughness={0.86} />
      </mesh>
      <mesh position={[0, 1.965, 0.255]} scale={[0.8, 0.56, 0.3]}>
        <sphereGeometry args={[0.26, 24, 16]} />
        <meshStandardMaterial color="#493027" roughness={0.92} />
      </mesh>
      <mesh position={[0, 1.99, 0.328]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.009, 0.06, 3, 6]} />
        <meshBasicMaterial color="#e1c5ad" />
      </mesh>
      <mesh position={[0, 2.035, 0.299]}>
        <sphereGeometry args={[0.025, 12, 10]} />
        <meshStandardMaterial color="#8a5942" roughness={0.84} />
      </mesh>
      <group>
        <mesh position={[-0.32, 1.49, 0]} rotation={[0, 0, -0.46]} castShadow>
          <capsuleGeometry args={[0.075, 0.22, 5, 10]} />
          <meshStandardMaterial color="#9b684e" roughness={0.84} />
        </mesh>
        <mesh position={[-0.45, 1.31, 0.075]} rotation={[0, 0, -0.58]} castShadow>
          <capsuleGeometry args={[0.068, 0.22, 5, 10]} />
          <meshStandardMaterial color="#9b684e" roughness={0.84} />
        </mesh>
        <mesh position={[-0.54, 1.15, 0.13]} castShadow>
          <sphereGeometry args={[0.075, 16, 14]} />
          <meshStandardMaterial color="#9b684e" roughness={0.84} />
        </mesh>
        <mesh position={[-0.49, 1.1, 0.23]} rotation={[0.2, 0, -0.5]} castShadow>
          <capsuleGeometry args={[0.028, 0.12, 4, 8]} />
          <meshStandardMaterial color="#9b684e" roughness={0.84} />
        </mesh>

        <mesh position={[0.32, 1.49, 0]} rotation={[0, 0, 0.46]} castShadow>
          <capsuleGeometry args={[0.075, 0.22, 5, 10]} />
          <meshStandardMaterial color="#9b684e" roughness={0.84} />
        </mesh>
        <mesh position={[0.43, 1.25, -0.005]} rotation={[0, 0, 0.16]} castShadow>
          <capsuleGeometry args={[0.068, 0.24, 5, 10]} />
          <meshStandardMaterial color="#9b684e" roughness={0.84} />
        </mesh>
        <mesh position={[0.45, 1.075, 0.005]} castShadow>
          <sphereGeometry args={[0.073, 16, 14]} />
          <meshStandardMaterial color="#9b684e" roughness={0.84} />
        </mesh>
        {[-1, 0, 1].map((finger) => (
          <mesh
            key={finger}
            position={[0.45 + finger * 0.035, 1.015, 0.025]}
            rotation={[0, 0, finger * 0.14]}
            castShadow
          >
            <capsuleGeometry args={[0.018, 0.055, 3, 6]} />
            <meshStandardMaterial color="#9b684e" roughness={0.84} />
          </mesh>
        ))}
      </group>

      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 0.155, 0.82, 0]} castShadow>
            <capsuleGeometry args={[0.115, 0.2, 4, 10]} />
            <meshStandardMaterial color="#203e65" roughness={0.76} />
          </mesh>
          <mesh position={[side * 0.155, 0.57, 0]}>
            <cylinderGeometry args={[0.079, 0.079, 0.13, 12]} />
            <meshStandardMaterial color="#e7e1d8" roughness={0.72} />
          </mesh>
          <mesh position={[side * 0.155, 0.34, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.36, 4, 10]} />
            <meshStandardMaterial color="#9b684e" roughness={0.84} />
          </mesh>
          <mesh position={[side * 0.155, 0.13, 0.07]} castShadow>
            <RoundedBox args={[0.25, 0.16, 0.4]} radius={0.055} smoothness={3}>
              <meshStandardMaterial color="#274b77" roughness={0.72} />
            </RoundedBox>
          </mesh>
          <mesh position={[side * 0.155, 0.09, 0.13]}>
            <boxGeometry args={[0.22, 0.035, 0.19]} />
            <meshStandardMaterial color="#343635" roughness={0.8} />
          </mesh>
        </group>
      ))}
      <mesh position={[-0.61, 1.09, 0.15]} castShadow>
        <sphereGeometry args={[0.18, 24, 20]} />
        <meshStandardMaterial color="#bd694b" roughness={0.7} />
      </mesh>
      <Line
        points={Array.from({ length: 49 }, (_, index) => {
          const angle = (Math.PI * 2 * index) / 48
          return [
            -0.61 + Math.cos(angle) * 0.183,
            1.09,
            0.15 + Math.sin(angle) * 0.183,
          ]
        })}
        color="#613829"
        lineWidth={1}
      />
      <Line
        points={Array.from({ length: 49 }, (_, index) => {
          const angle = (Math.PI * 2 * index) / 48
          return [
            -0.61,
            1.09 + Math.cos(angle) * 0.183,
            0.15 + Math.sin(angle) * 0.183,
          ]
        })}
        color="#613829"
        lineWidth={1}
      />
    </group>
  )
}

export { PlayerFigure }
