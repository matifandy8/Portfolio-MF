
function SideTribune({ side }: { side: -1 | 1 }) {
  const rowCount = 4
  const seatsPerRow = 12

  return (
    <group>
      {Array.from({ length: rowCount }, (_, row) => {
        const rowX = side * (9.05 + row * 0.76)
        const deckY = 0.16 + row * 0.36
        const seatX = rowX + side * 0.015
        const seatY = deckY + 0.18

        return (
          <group key={`tribune-${side}-${row}`}>
            <mesh position={[rowX, deckY, 0]} receiveShadow castShadow>
              <boxGeometry args={[0.72, 0.24, 9.35]} />
              <meshStandardMaterial color="#424643" roughness={0.82} />
            </mesh>
            {Array.from({ length: seatsPerRow }, (_, seat) => {
              const z = -4.03 + seat * 0.735
              return (
                <group key={`seat-${seat}`} position={[seatX, seatY, z]}>
                  <mesh castShadow>
                    <boxGeometry args={[0.53, 0.14, 0.58]} />
                    <meshStandardMaterial
                      color={row % 2 === 0 ? '#354f69' : '#3a5875'}
                      roughness={0.68}
                    />
                  </mesh>
                  <mesh position={[side * 0.2, 0.2, 0]} castShadow>
                    <boxGeometry args={[0.13, 0.42, 0.58]} />
                    <meshStandardMaterial
                      color={row % 2 === 0 ? '#354f69' : '#3a5875'}
                      roughness={0.68}
                    />
                  </mesh>
                </group>
              )
            })}
          </group>
        )
      })}

      {[ -4.55, 0, 4.55 ].map((z) => (
        <mesh key={`rail-post-${side}-${z}`} position={[side * 12.02, 1.86, z]}>
          <boxGeometry args={[0.08, 1.46, 0.08]} />
          <meshStandardMaterial color="#888a83" metalness={0.42} roughness={0.46} />
        </mesh>
      ))}
      <mesh position={[side * 12.02, 2.57, 0]}>
        <boxGeometry args={[0.08, 0.08, 9.2]} />
        <meshStandardMaterial color="#888a83" metalness={0.42} roughness={0.46} />
      </mesh>
    </group>
  )
}

export { SideTribune }
