import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { CONTACT_EMAIL } from '../components/ContactPanel'

function LEDBoardIcon({
  icon,
  width,
  height,
}: {
  icon: string
  width: number
  height: number
}) {
  const texture = useTexture(icon)

  return (
    <mesh position={[-width / 2 + height * 0.72, 0, 0.096]}>
      <planeGeometry args={[height * 0.58, height * 0.58]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.04}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

type LEDAd = {
  text: string
  effect: 'scroll' | 'blink' | 'static'
  duration: number
}

const perimeterAds: Record<string, LEDAd[]> = {
  LinkedIn: [
    { text: 'MATIAS FANDINO · CONNECT WITH ME', effect: 'scroll', duration: 6000 },
    { text: 'OPEN LINKEDIN PROFILE', effect: 'static', duration: 4000 },
  ],
  GitHub: [
    { text: 'MATIFANDY8 · SELECTED CODE', effect: 'scroll', duration: 6000 },
    { text: 'EXPLORE MY PROJECTS', effect: 'static', duration: 4000 },
  ],
  Email: [
    { text: CONTACT_EMAIL.toUpperCase(), effect: 'scroll', duration: 7000 },
    { text: 'LET’S BUILD SOMETHING', effect: 'blink', duration: 4000 },
  ],
}

function LEDMarquee({
  label,
  ads,
  hasIcon,
  width,
  height,
}: {
  label: string
  ads: LEDAd[]
  hasIcon: boolean
  width: number
  height: number
}) {
  const [adIndex, setAdIndex] = useState(0)
  const activeAd = ads[adIndex]
  const elapsed = useRef(0)
  const frameAccumulator = useRef(0)
  const { canvas, texture } = useMemo(() => {
    const screen = document.createElement('canvas')
    screen.width = 1024
    screen.height = Math.max(72, Math.round((1024 * height) / width))
    const ledTexture = new THREE.CanvasTexture(screen)
    ledTexture.colorSpace = THREE.SRGBColorSpace
    ledTexture.minFilter = THREE.LinearFilter
    ledTexture.magFilter = THREE.LinearFilter
    return { canvas: screen, texture: ledTexture }
  }, [height, width])
  const textureRef = useRef(texture)
  const dotPattern = useMemo(() => {
    const tile = document.createElement('canvas')
    tile.width = 10
    tile.height = 10
    const tileContext = tile.getContext('2d')
    if (!tileContext) throw new Error('Unable to create the LED pixel pattern.')
    tileContext.fillStyle = '#171918'
    tileContext.fillRect(0, 0, tile.width, tile.height)
    tileContext.beginPath()
    tileContext.arc(5, 5, Math.max(0.7, canvas.height / 120), 0, Math.PI * 2)
    tileContext.fillStyle = '#48443d'
    tileContext.fill()
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Unable to create the LED screen context.')
    const pattern = context.createPattern(tile, 'repeat')
    if (!pattern) throw new Error('Unable to create the LED pixel pattern.')
    return pattern
  }, [canvas])

  useEffect(() => {
    elapsed.current = 0
    const timeoutId = window.setTimeout(
      () => setAdIndex((index) => (index + 1) % ads.length),
      activeAd.duration,
    )
    return () => window.clearTimeout(timeoutId)
  }, [activeAd.duration, adIndex, ads])

  useEffect(() => () => texture.dispose(), [texture])

  useFrame((_, delta) => {
    elapsed.current += delta
    frameAccumulator.current += delta
    if (frameAccumulator.current < 1 / 24) return
    frameAccumulator.current %= 1 / 24

    const context = canvas.getContext('2d')
    if (!context) return
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = '#111312'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.globalAlpha = 0.68
    context.fillStyle = dotPattern
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.globalAlpha = 1

    const contentLeft = hasIcon
      ? Math.round((height * 0.96 * canvas.width) / width)
      : 34
    const contentWidth = canvas.width - contentLeft - 28
    context.textAlign = 'left'
    context.textBaseline = 'middle'
    context.font = `700 ${Math.max(11, Math.round(canvas.height * 0.13))}px "Courier New", monospace`
    context.fillStyle = '#aaa79d'
    context.fillText(
      `${label.toUpperCase()}  /  COURTSIDE`,
      contentLeft,
      canvas.height * 0.26,
    )
    context.fillStyle = '#df9574'
    let fontSize = Math.max(12, Math.round(canvas.height * 0.28))
    context.font = `700 ${fontSize}px "Courier New", monospace`
    while (
      context.measureText(activeAd.text).width > contentWidth * 0.94 &&
      fontSize > 12
    ) {
      fontSize -= 2
      context.font = `700 ${fontSize}px "Courier New", monospace`
    }

    context.save()
    context.beginPath()
    context.rect(contentLeft, canvas.height * 0.39, contentWidth, canvas.height * 0.56)
    context.clip()
    if (activeAd.effect === 'static') {
      context.textAlign = 'center'
      context.fillText(
        activeAd.text,
        contentLeft + contentWidth / 2,
        canvas.height * 0.68,
      )
    } else if (
      activeAd.effect === 'blink' &&
      Math.floor(elapsed.current / 0.8) % 2 === 1
    ) {
      context.restore()
      textureRef.current.needsUpdate = true
      return
    } else {
      context.textAlign = 'left'
      const separator = '     /     '
      const message = `${activeAd.text}${separator}`
      const messageWidth = context.measureText(message).width
      const offset = (elapsed.current * 105) % messageWidth
      const firstX = contentLeft + contentWidth - offset
      context.fillText(message, firstX, canvas.height * 0.68)
      context.fillText(message, firstX + messageWidth, canvas.height * 0.68)
    }
    context.restore()
    textureRef.current.needsUpdate = true
  })

  return (
    <mesh position={[0, 0, 0.086]} raycast={() => {}}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  )
}

function LEDPerimeterBoard({
  label,
  href,
  detail,
  icon,
  position,
  rotation,
  size,
}: {
  label: string
  href: string
  detail: string
  icon?: string
  position: [number, number, number]
  rotation: [number, number, number]
  size: [number, number]
}) {
  const [width, height] = size

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(event) => {
        event.stopPropagation()
        window.open(href, '_blank', 'noopener,noreferrer')
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      <mesh castShadow>
        <boxGeometry args={[width + 0.14, height + 0.14, 0.16]} />
        <meshStandardMaterial color="#242725" metalness={0.38} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.084]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#171a19" />
      </mesh>
      <LEDMarquee
        label={label}
        ads={perimeterAds[label] ?? [{ text: detail, effect: 'scroll', duration: 6000 }]}
        hasIcon={Boolean(icon)}
        width={width}
        height={height}
      />
      {icon && <LEDBoardIcon icon={icon} width={width} height={height} />}
      <Line
        points={[
          [-width * 0.48, height * 0.39, 0.09],
          [width * 0.48, height * 0.39, 0.09],
        ]}
        color="#bd694b"
        lineWidth={1.5}
      />
      {[-1, 1].flatMap((xSide) =>
        [-1, 1].map((ySide) => (
          <mesh
            key={`${xSide}-${ySide}`}
            position={[xSide * width * 0.48, ySide * height * 0.4, 0.09]}
          >
            <sphereGeometry args={[0.025, 12, 8]} />
            <meshBasicMaterial color="#df9574" />
          </mesh>
        )),
      )}
    </group>
  )
}

export { LEDPerimeterBoard }
