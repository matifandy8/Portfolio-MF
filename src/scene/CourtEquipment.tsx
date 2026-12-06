import { Line } from '@react-three/drei'
import { arcPoints } from './courtGeometry'

function Hoop({
  onOpen,
  end,
}: {
  onOpen: () => void
  end: 'far' | 'near'
}) {
  return (
    <group
      position={[0, 0.09, end === 'far' ? -4.1 : 4.1]}
      rotation={[0, end === 'far' ? 0 : Math.PI, 0]}
      onClick={(event) => {
        event.stopPropagation()
        onOpen()
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      <mesh position={[0, 1.09, -1.05]}>
        <boxGeometry args={[0.14, 2.18, 0.14]} />
        <meshStandardMaterial color="#96958e" metalness={0.42} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.05, -1.05]}>
        <boxGeometry args={[0.9, 0.1, 0.68]} />
        <meshStandardMaterial color="#686a63" metalness={0.35} roughness={0.48} />
      </mesh>
      <mesh position={[0, 2.2, -0.8]} rotation={[0.32, 0, 0]}>
        <boxGeometry args={[0.09, 0.09, 0.72]} />
        <meshStandardMaterial color="#96958e" metalness={0.42} roughness={0.42} />
      </mesh>
      <mesh position={[0, 2.12, -0.48]} castShadow>
        <boxGeometry args={[1.5, 0.84, 0.09]} />
        <meshBasicMaterial
          color="#e7e1d8"
        />
      </mesh>
      <mesh position={[0, 2.12, -0.416]}>
        <boxGeometry args={[0.5, 0.28, 0.018]} />
        <meshBasicMaterial color="#b8613f" />
      </mesh>
      <mesh position={[0, 1.83, -0.22]}>
        <boxGeometry args={[0.055, 0.05, 0.44]} />
        <meshStandardMaterial color="#a9a49a" metalness={0.5} roughness={0.38} />
      </mesh>
      <mesh position={[0, 1.83, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.19, 0.024, 12, 48]} />
        <meshBasicMaterial color="#d98059" />
      </mesh>
      {Array.from({ length: 16 }, (_, index) => {
        const ringAngle = (Math.PI * 2 * index) / 16
        return (
          <Line
            key={`net-thread-${index}`}
            points={[
              [Math.cos(ringAngle) * 0.19, 1.83, Math.sin(ringAngle) * 0.19],
              [Math.cos(ringAngle) * 0.1, 1.61, Math.sin(ringAngle) * 0.1],
            ]}
            color="#e6a382"
            lineWidth={1.2}
            transparent
            opacity={0.72}
          />
        )
      })}
      <Line
        points={arcPoints(0.1, 0, Math.PI * 2, 32, 1.61)}
        color="#e6a382"
        lineWidth={0.8}
        transparent
        opacity={0.72}
      />
    </group>
  )
}

function AttackZone({
  onOpen,
  end,
}: {
  onOpen: () => void
  end: 'far' | 'near'
}) {
  return (
    <group
      position={[0, 0.1, end === 'far' ? -3.15 : 3.15]}
      rotation={[0, end === 'far' ? 0 : Math.PI, 0]}
      onClick={(event) => {
        event.stopPropagation()
        onOpen()
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.9, 2.7]} />
        <meshBasicMaterial
          color="#bd694b"
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>
      <Line
        points={[
          [-1.45, 0, -1.35],
          [-1.45, 0, 1.35],
          [1.45, 0, 1.35],
          [1.45, 0, -1.35],
          [-1.45, 0, -1.35],
        ]}
        color="#d98059"
        lineWidth={1.5}
        transparent
        opacity={0.9}
      />
      <Line
        points={[
          [-1.45, 0.002, 1.35],
          [1.45, 0.002, 1.35],
        ]}
        color="#ebe6dc"
        lineWidth={1.5}
        transparent
        opacity={0.75}
      />
    </group>
  )
}

export { Hoop, AttackZone }
