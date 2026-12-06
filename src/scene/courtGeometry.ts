export const courtLines = [
  [[-8, 0.105, -4.5], [8, 0.105, -4.5]],
  [[-8, 0.105, 4.5], [8, 0.105, 4.5]],
  [[-8, 0.105, -4.5], [-8, 0.105, 4.5]],
  [[8, 0.105, -4.5], [8, 0.105, 4.5]],
  [[0, 0.105, -4.5], [0, 0.105, 4.5]],
  [[-1.45, 0.105, -4.5], [-1.45, 0.105, -1.8]],
  [[1.45, 0.105, -4.5], [1.45, 0.105, -1.8]],
  [[-1.45, 0.105, -1.8], [1.45, 0.105, -1.8]],
  [[-1.45, 0.105, 4.5], [-1.45, 0.105, 1.8]],
  [[1.45, 0.105, 4.5], [1.45, 0.105, 1.8]],
  [[-1.45, 0.105, 1.8], [1.45, 0.105, 1.8]],
  [[-7.5, 0.105, -4.5], [-7.5, 0.105, -3.04]],
  [[7.5, 0.105, -4.5], [7.5, 0.105, -3.04]],
  [[-7.5, 0.105, 4.5], [-7.5, 0.105, 3.04]],
  [[7.5, 0.105, 4.5], [7.5, 0.105, 3.04]],
] as [number, number, number][][]

export function arcPoints(
  radius: number,
  startAngle: number,
  endAngle: number,
  segments = 72,
  y = 0.04,
  zOffset = 0,
): [number, number, number][] {
  return Array.from({ length: segments + 1 }, (_, index) => {
    const angle = startAngle + ((endAngle - startAngle) * index) / segments
    return [Math.cos(angle) * radius, y, Math.sin(angle) * radius + zOffset]
  })
}
