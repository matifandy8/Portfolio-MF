import { Billboard, Line, Text } from '@react-three/drei'
import { arcPoints, courtLines } from './courtGeometry'

function CourtLines() {
  const threePointAngle = Math.asin(1 / 3.85)

  return (
    <group>
      {courtLines.map((points, index) => (
        <Line
          key={`court-line-${index}`}
          points={points}
          color="#ebe6dc"
          lineWidth={1.5}
          transparent
          opacity={0.64}
        />
      ))}
      <Line
        points={arcPoints(1.05, 0, Math.PI * 2, 72, 0.105)}
        color="#ebe6dc"
        lineWidth={1.5}
        transparent
        opacity={0.64}
      />
      <Line
        points={arcPoints(1.03, 0, Math.PI * 2, 64, 0.105, -1.8)}
        color="#ebe6dc"
        lineWidth={1.5}
        transparent
        opacity={0.64}
      />
      <Line
        points={arcPoints(1.03, 0, Math.PI * 2, 64, 0.105, 1.8)}
        color="#ebe6dc"
        lineWidth={1.5}
        transparent
        opacity={0.64}
      />
      <Line
        points={arcPoints(
          3.85,
          threePointAngle,
          Math.PI - threePointAngle,
          72,
          0.105,
          -4.05,
        )}
        color="#ebe6dc"
        lineWidth={1.5}
        transparent
        opacity={0.7}
      />
      <Line
        points={arcPoints(
          3.85,
          Math.PI + threePointAngle,
          Math.PI * 2 - threePointAngle,
          72,
          0.105,
          4.05,
        )}
        color="#ebe6dc"
        lineWidth={1.5}
        transparent
        opacity={0.7}
      />
    </group>
  )
}

function InteractiveSign({
  label,
  position,
}: {
  label: string
  position: [number, number, number]
}) {
  return (
    <Billboard position={position}>
      <group>
        <Text
          position={[0, 0, 0]}
          fontSize={0.14}
          color="#d6c3b6"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
          raycast={() => {}}
        >
          {label}
        </Text>
        <Line
          points={[
            [-0.15, -0.1, 0],
            [0.15, -0.1, 0],
          ]}
          color="#bd694b"
          lineWidth={1}
          transparent
          opacity={0.65}
        />
      </group>
    </Billboard>
  )
}

export { CourtLines, InteractiveSign }
