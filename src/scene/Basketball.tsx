import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

const BALL_RADIUS = 0.13

function Basketball({
  onShoot,
  onShotMade,
  shotRequest,
}: {
  onShoot: () => void
  onShotMade: () => void
  shotRequest: number
}) {
  const ballRef = useRef<THREE.Group>(null)
  const targetScale = useRef(1)
  const idleElapsed = useRef(0)
  const shotElapsed = useRef(0)
  const lastShotRequest = useRef(0)
  const shotActive = useRef(false)
  const shotStart = new THREE.Vector3(0, 0.22, 0)
  const hoopCenter = new THREE.Vector3(0, 1.92, -4.1)
  const shotDuration = 1.05
  const dropDuration = 0.45
  const returnDuration = 0.7

  useFrame((_, delta) => {
    if (!ballRef.current) return
    const frameDelta = Math.min(delta, 0.05)

    if (shotRequest !== lastShotRequest.current) {
      lastShotRequest.current = shotRequest
      shotElapsed.current = 0
      shotActive.current = true
      targetScale.current = 1
      document.body.style.cursor = 'auto'
    }

    if (shotActive.current) {
      shotElapsed.current += frameDelta
      const elapsed = shotElapsed.current
      ballRef.current.rotation.x += frameDelta * 8
      ballRef.current.rotation.z += frameDelta * 11

      if (elapsed < shotDuration) {
        const progress = elapsed / shotDuration
        ballRef.current.position.lerpVectors(shotStart, hoopCenter, progress)
        ballRef.current.position.y += Math.sin(progress * Math.PI) * 2.15
      } else if (elapsed < shotDuration + dropDuration) {
        const progress = (elapsed - shotDuration) / dropDuration
        ballRef.current.position.set(
          hoopCenter.x,
          hoopCenter.y - progress * 0.72,
          hoopCenter.z,
        )
      } else if (elapsed < shotDuration + dropDuration + returnDuration) {
        const progress =
          (elapsed - shotDuration - dropDuration) / returnDuration
        const easedProgress = 1 - (1 - progress) ** 2
        ballRef.current.position.set(
          THREE.MathUtils.lerp(hoopCenter.x, shotStart.x, easedProgress),
          shotStart.y + Math.sin(progress * Math.PI) * 0.32,
          THREE.MathUtils.lerp(hoopCenter.z, shotStart.z, easedProgress),
        )
      } else {
        shotActive.current = false
        ballRef.current.position.copy(shotStart)
        ballRef.current.rotation.set(0, 0, 0)
        onShotMade()
      }
    } else {
      idleElapsed.current += frameDelta
      ballRef.current.rotation.y += frameDelta * 0.2
      ballRef.current.position.y =
        shotStart.y + Math.sin(idleElapsed.current * 1.2) * 0.025
    }

    const scale = ballRef.current.scale.x
    const nextScale = THREE.MathUtils.damp(
      scale,
      targetScale.current,
      8,
      frameDelta,
    )
    ballRef.current.scale.setScalar(nextScale)
  })

  const seam = (points: [number, number, number][]) => (
    <Line points={points} color="#613829" lineWidth={1.6} />
  )

  return (
    <group
      ref={ballRef}
      position={[0, 0.22, 0]}
      onClick={(event) => {
        event.stopPropagation()
        onShoot()
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        if (!shotActive.current) {
          targetScale.current = 1.12
          document.body.style.cursor = 'pointer'
        }
      }}
      onPointerOut={() => {
        targetScale.current = 1
        document.body.style.cursor = 'auto'
      }}
    >
      <mesh>
        <sphereGeometry args={[BALL_RADIUS, 40, 40]} />
        <meshStandardMaterial
          color="#bd694b"
          roughness={0.7}
          metalness={0.02}
        />
      </mesh>
      {seam(
        Array.from({ length: 65 }, (_, index) => {
          const angle = (Math.PI * 2 * index) / 64
          return [
            Math.cos(angle) * (BALL_RADIUS + 0.004),
            0,
            Math.sin(angle) * (BALL_RADIUS + 0.004),
          ]
        }),
      )}
      {seam(
        Array.from({ length: 65 }, (_, index) => {
          const angle = (Math.PI * 2 * index) / 64
          return [
            0,
            Math.cos(angle) * (BALL_RADIUS + 0.004),
            Math.sin(angle) * (BALL_RADIUS + 0.004),
          ]
        }),
      )}
      {seam(
        Array.from({ length: 65 }, (_, index) => {
          const angle = (Math.PI * 2 * index) / 64
          return [
            Math.cos(angle) * (BALL_RADIUS + 0.004),
            Math.sin(angle) * (BALL_RADIUS + 0.004),
            0,
          ]
        }),
      )}
    </group>
  )
}

export { Basketball }
