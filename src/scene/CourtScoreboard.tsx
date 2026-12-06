import { useEffect, useState } from 'react'
import { Line, RoundedBox, Text } from '@react-three/drei'
import type { ShotStatus } from '../types'

const sevenSegmentDigits: Record<string, readonly string[]> = {
  '0': ['a', 'b', 'c', 'd', 'e', 'f'],
  '1': ['b', 'c'],
  '2': ['a', 'b', 'g', 'e', 'd'],
  '3': ['a', 'b', 'g', 'c', 'd'],
  '4': ['f', 'g', 'b', 'c'],
  '5': ['a', 'f', 'g', 'c', 'd'],
  '6': ['a', 'f', 'g', 'e', 'c', 'd'],
  '7': ['a', 'b', 'c'],
  '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  '9': ['a', 'b', 'c', 'd', 'f', 'g'],
}

const sevenSegmentBars = [
  { id: 'a', position: [0, 0.42, 0], size: [0.62, 0.1, 0.035] },
  { id: 'b', position: [0.34, 0.21, 0], size: [0.1, 0.34, 0.035] },
  { id: 'c', position: [0.34, -0.21, 0], size: [0.1, 0.34, 0.035] },
  { id: 'd', position: [0, -0.42, 0], size: [0.62, 0.1, 0.035] },
  { id: 'e', position: [-0.34, -0.21, 0], size: [0.1, 0.34, 0.035] },
  { id: 'f', position: [-0.34, 0.21, 0], size: [0.1, 0.34, 0.035] },
  { id: 'g', position: [0, 0, 0], size: [0.62, 0.1, 0.035] },
] as const

function LEDDisplay({
  value,
  position,
  digitWidth,
  maxWidth,
  color,
}: {
  value: string
  position: [number, number, number]
  digitWidth: number
  maxWidth: number
  color: string
}) {
  const advance = digitWidth * 1.25
  const displayWidth = value.length * advance - digitWidth * 0.25
  const scale = Math.min(1, maxWidth / displayWidth)

  return (
    <group position={position} scale={scale}>
      {value.split('').map((character, index) => {
        const x = -displayWidth / 2 + digitWidth / 2 + index * advance
        if (character === ':') {
          return (
            <group key={`${character}-${index}`} position={[x, 0, 0]}>
              {[0.2, -0.2].map((y) => (
                <mesh key={y} position={[0, y * digitWidth, 0]}>
                  <circleGeometry args={[digitWidth * 0.055, 12]} />
                  <meshBasicMaterial color={color} toneMapped={false} />
                </mesh>
              ))}
            </group>
          )
        }

        const litSegments = sevenSegmentDigits[character] ?? []
        return (
          <group key={`${character}-${index}`} position={[x, 0, 0]}>
            {sevenSegmentBars.map((segment) => (
              <mesh
                key={segment.id}
                position={[
                  segment.position[0] * digitWidth,
                  segment.position[1] * digitWidth,
                  segment.position[2],
                ]}
              >
                <boxGeometry
                  args={[
                    segment.size[0] * digitWidth,
                    segment.size[1] * digitWidth,
                    segment.size[2],
                  ]}
                />
                <meshBasicMaterial
                  color={litSegments.includes(segment.id) ? color : '#3b2925'}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </group>
        )
      })}
    </group>
  )
}

function CourtScoreboard({
  shotsAttempted,
  shotsMade,
  shotStatus,
}: {
  shotsAttempted: number
  shotsMade: number
  shotStatus: ShotStatus
}) {
  const [localTime, setLocalTime] = useState(() =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Montevideo',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date()),
  )

  useEffect(() => {
    const updateTime = () => {
      setLocalTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'America/Montevideo',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        }).format(new Date()),
      )
    }
    const intervalId = window.setInterval(updateTime, 30_000)
    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <group position={[0, 5.15, -4.84]}>
      <RoundedBox
        args={[5.8, 2.05, 0.24]}
        radius={0.065}
        smoothness={4}
        position={[0, 0, -0.04]}
        castShadow
      >
        <meshStandardMaterial color="#555650" metalness={0.42} roughness={0.46} />
      </RoundedBox>
      <mesh position={[0, 0, 0.088]}>
        <planeGeometry args={[5.62, 1.87]} />
        <meshBasicMaterial color="#232624" />
      </mesh>
      {[-1.82, 1.82].map((x) => (
        <mesh key={x} position={[x, -1.82, -0.17]} castShadow>
          <boxGeometry args={[0.1, 2.42, 0.12]} />
          <meshStandardMaterial color="#92938c" metalness={0.46} roughness={0.44} />
        </mesh>
      ))}
      <Line
        points={[
          [-2.7, 0.72, 0.105],
          [2.7, 0.72, 0.105],
        ]}
        color="#bd694b"
        lineWidth={2}
      />
      <Text
        position={[-2.58, 0.86, 0.11]}
        fontSize={0.095}
        color="#a8aaa2"
        anchorX="left"
        anchorY="middle"
        letterSpacing={0.1}
        raycast={() => {}}
      >
        MF  /  COURTSIDE
      </Text>
      <Text
        position={[2.58, 0.86, 0.11]}
        fontSize={0.095}
        color="#a8aaa2"
        anchorX="right"
        anchorY="middle"
        letterSpacing={0.1}
        raycast={() => {}}
      >
        PORTFOLIO DISPLAY
      </Text>
      <Text
        position={[0, 0.58, 0.11]}
        fontSize={0.085}
        color="#a8aaa2"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
        raycast={() => {}}
      >
        MONTEVIDEO · UTC−3
      </Text>
      <LEDDisplay
        value={localTime}
        position={[0, 0.25, 0.14]}
        digitWidth={0.48}
        maxWidth={2.05}
        color="#ed644b"
      />
      <Text
        position={[-2.02, 0.49, 0.11]}
        fontSize={0.11}
        color="#a8aaa2"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
        raycast={() => {}}
      >
        MADE
      </Text>
      <LEDDisplay
        value={String(shotsMade).padStart(2, '0')}
        position={[-2.02, 0.04, 0.14]}
        digitWidth={0.62}
        maxWidth={1.08}
        color="#ed644b"
      />
      <Text
        position={[-2.02, -0.52, 0.11]}
        fontSize={0.08}
        color="#8f918a"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
        raycast={() => {}}
      >
        SHOTS CONVERTED
      </Text>
      <Text
        position={[2.02, 0.49, 0.11]}
        fontSize={0.11}
        color="#a8aaa2"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
        raycast={() => {}}
      >
        ATTEMPTS
      </Text>
      <LEDDisplay
        value={String(shotsAttempted).padStart(2, '0')}
        position={[2.02, 0.04, 0.14]}
        digitWidth={0.62}
        maxWidth={1.08}
        color="#ed644b"
      />
      <Text
        position={[2.02, -0.52, 0.11]}
        fontSize={0.08}
        color={shotStatus === 'shooting' ? '#df9574' : '#8f918a'}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.06}
        raycast={() => {}}
      >
        {shotStatus === 'shooting' ? 'SHOT IN THE AIR' : 'LIVE COUNT'}
      </Text>
      <Text
        position={[0, -0.61, 0.11]}
        fontSize={0.12}
        color="#f0e9df"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.045}
        raycast={() => {}}
      >
        MATÍAS FANDIÑO · DEVELOPER / EDUCATOR
      </Text>
      <Line
        points={[
          [-1.22, -0.7, 0.105],
          [-1.22, 0.66, 0.105],
        ]}
        color="#5b625e"
        lineWidth={1}
      />
      <Line
        points={[
          [1.22, -0.7, 0.105],
          [1.22, 0.66, 0.105],
        ]}
        color="#5b625e"
        lineWidth={1}
      />
      {[
        [-2.67, 0.86],
        [2.67, 0.86],
        [-2.67, -0.86],
        [2.67, -0.86],
      ].map(([x, y]) => (
        <mesh key={`${x}-${y}`} position={[x, y, 0.115]}>
          <circleGeometry args={[0.035, 12]} />
          <meshBasicMaterial color="#bd694b" />
        </mesh>
      ))}
    </group>
  )
}

export { CourtScoreboard }
