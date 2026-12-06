import { useEffect, useRef } from 'react'
import { CameraControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { CONTACT_EMAIL } from '../components/ContactPanel'
import type { FocusName, PanelName, ShotStatus } from '../types'
import { CourtLines, InteractiveSign } from './CourtDecor'
import { LEDPerimeterBoard } from './LEDBoard'
import { CourtScoreboard } from './CourtScoreboard'
import { PlayerFigure } from './PlayerFigure'
import { Hoop, AttackZone } from './CourtEquipment'
import { Basketball } from './Basketball'
import { SideTribune } from './SideTribune'

const cameraViews: Record<
  FocusName,
  { position: [number, number, number]; target: [number, number, number] }
> = {
  overview: { position: [0, 16, 28], target: [0, 0.3, 0] },
  experience: { position: [5, 8, 9], target: [0, 0.4, -2.8] },
  projects: { position: [3.8, 7.8, 3.8], target: [0, 0.7, -3.2] },
  skills: { position: [5.4, 4.7, 6.2], target: [0, 0.16, 0] },
  profile: { position: [8.65, 4.8, 8], target: [5, 1, 0.45] },
  contact: { position: [0, 8, 15], target: [0, 2.7, 0] },
}

function CourtScene({
  onOpen,
  onShoot,
  onShotMade,
  shotRequest,
  shotStatus,
  shotsAttempted,
  shotsMade,
  focus,
}: {
  onOpen: (panel: PanelName) => void
  onShoot: () => void
  onShotMade: () => void
  shotRequest: number
  shotStatus: ShotStatus
  shotsAttempted: number
  shotsMade: number
  focus: FocusName
}) {
  const controlsRef = useRef<CameraControls | null>(null)

  useEffect(() => {
    const view = cameraViews[focus]
    void controlsRef.current?.setLookAt(
      ...view.position,
      ...view.target,
      true,
    )
  }, [focus])

  return (
    <>
      <color attach="background" args={['#151716']} />
      <fog attach="fog" args={['#151716', 28, 58]} />
      <ambientLight intensity={1.15} />
      <directionalLight
        position={[5, 10, 4]}
        intensity={2.1}
        color="#f3dfca"
      />
      <pointLight position={[-6, 5, -2]} intensity={24} color="#c77958" />
      <CameraControls
        ref={controlsRef}
        makeDefault
        minDistance={8}
        maxDistance={44}
        minPolarAngle={0.2}
        maxPolarAngle={1.42}
        dollySpeed={0.7}
        truckSpeed={0.45}
        smoothTime={0.6}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.44, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#1c1e1d" roughness={1} />
      </mesh>
      <RoundedBox
        args={[17.4, 0.32, 11]}
        radius={0.28}
        smoothness={5}
        position={[0, -0.3, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#383b3b" roughness={0.72} metalness={0.08} />
      </RoundedBox>
      <mesh position={[0, -0.03, 0]}>
        <boxGeometry args={[17.1, 0.22, 10.7]} />
        <meshBasicMaterial color="#6e8a3b" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.09, 0]}>
        <planeGeometry args={[16, 9]} />
        <meshBasicMaterial color="#496fa6" side={THREE.DoubleSide} />
      </mesh>
      {Array.from({ length: 16 }, (_, index) => (
        <mesh
          key={`court-plank-${index}`}
          position={[-7.5 + index, 0.092, 0]}
        >
          <boxGeometry args={[0.985, 0.003, 8.96]} />
          <meshBasicMaterial color={index % 2 === 0 ? '#365b94' : '#3b629b'} />
        </mesh>
      ))}
      <CourtLines />
      <SideTribune side={-1} />
      <SideTribune side={1} />
      <AttackZone end="far" onOpen={() => onOpen('experience')} />
      <AttackZone end="near" onOpen={() => onOpen('experience')} />
      <Hoop end="far" onOpen={() => onOpen('projects')} />
      <CourtScoreboard
        shotsAttempted={shotsAttempted}
        shotsMade={shotsMade}
        shotStatus={shotStatus}
      />
      <LEDPerimeterBoard
        label="LinkedIn"
        detail="MATIAS FANDINO"
        href="https://www.linkedin.com/in/matiasfandino/?isSelfProfile=true"
        icon="/social/linkedin.svg"
        position={[-8.62, 0.67, -2.22]}
        rotation={[0, Math.PI / 2, 0]}
        size={[4.2, 0.7]}
      />
      <LEDPerimeterBoard
        label="GitHub"
        detail="MATIFANDY8"
        href="https://github.com/matifandy8"
        icon="/social/github.svg"
        position={[-8.62, 0.67, 2.22]}
        rotation={[0, Math.PI / 2, 0]}
        size={[4.2, 0.7]}
      />
      <LEDPerimeterBoard
        label="Email"
        detail={CONTACT_EMAIL}
        href={`mailto:${CONTACT_EMAIL}`}
        position={[8.62, 0.67, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        size={[8.8, 0.7]}
      />
      <InteractiveSign label="SHOOT" position={[0, 0.62, 0]} />
      <InteractiveSign
        label="PROJECTS"
        position={[0, 2.95, -4.1]}
      />
      <InteractiveSign
        label="EXPERIENCE"
        position={[0, 0.62, -2.75]}
      />
      <InteractiveSign
        label="EXPERIENCE"
        position={[0, 0.62, 2.75]}
      />
      <PlayerFigure onOpen={() => onOpen('profile')} />
      <InteractiveSign
        label="PROFILE"
        position={[5, 2.62, 0.45]}
      />
      <Basketball
        onShoot={onShoot}
        onShotMade={onShotMade}
        shotRequest={shotRequest}
      />
    </>
  )
}

export { CourtScene }
