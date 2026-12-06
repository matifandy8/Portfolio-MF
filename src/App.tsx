import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Crosshair, Radio, RotateCcw } from 'lucide-react'
import { ContentModal } from './components/ContentModal'
import { CourtScene } from './scene/CourtScene'
import type { FocusName, PanelName, ShotStatus } from './types'

function App() {
  const [activePanel, setActivePanel] = useState<PanelName | null>(null)
  const [sceneFocus, setSceneFocus] = useState<FocusName>('overview')
  const [shotRequest, setShotRequest] = useState(0)
  const [shotStatus, setShotStatus] = useState<ShotStatus>('ready')
  const [shotsAttempted, setShotsAttempted] = useState(0)
  const [shotsMade, setShotsMade] = useState(0)
  const shotLock = useRef(false)
  const closeModal = () => setActivePanel(null)
  const openPanel = (panel: PanelName) => {
    setSceneFocus(panel)
    setActivePanel(panel)
  }
  const shoot = () => {
    if (shotLock.current) return
    shotLock.current = true
    setShotStatus('shooting')
    setShotsAttempted((attempts) => attempts + 1)
    setShotRequest((request) => request + 1)
  }
  const finishShot = () => {
    shotLock.current = false
    setShotStatus('made')
    setShotsMade((made) => made + 1)
  }

  useEffect(
    () => () => {
      document.body.style.cursor = 'auto'
    },
    [],
  )

  return (
    <main className="relative isolate min-h-[100dvh] overflow-hidden bg-[#151716] font-sans text-stone-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_54%_48%,rgba(193,116,84,0.1),transparent_45%)]" />
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [15, 13, 22], fov: 35 }}
          dpr={[1, 1.6]}
          gl={{ antialias: true, alpha: false }}
          onCreated={({ gl }) => {
            gl.setClearColor('#151716')
          }}
          fallback={
            <div className="grid min-h-[100dvh] place-items-center px-6 text-center text-sm text-stone-300">
              This 3D experience requires a browser with WebGL support.
            </div>
          }
        >
          <CourtScene
            onOpen={openPanel}
            onShoot={shoot}
            onShotMade={finishShot}
            shotRequest={shotRequest}
            shotStatus={shotStatus}
            shotsAttempted={shotsAttempted}
            shotsMade={shotsMade}
            focus={sceneFocus}
          />
        </Canvas>
      </div>

      <header className="pointer-events-none relative z-10 flex items-start justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <a
          href="#inicio"
          className="pointer-events-auto inline-flex items-center gap-3 text-sm font-medium tracking-wide text-stone-100"
        >
          <span className="grid size-8 place-items-center border border-white/15 font-mono text-[11px] text-[#df9574]">
            MF
          </span>
          MATÍAS FANDIÑO
        </a>
        <div className="pointer-events-auto hidden items-center gap-2 border border-white/10 bg-[#151716]/55 px-3 py-2 text-[10px] tracking-[0.14em] text-stone-400 backdrop-blur-md sm:flex">
          <Radio aria-hidden="true" className="size-3 text-[#df9574]" strokeWidth={1.5} />
          MONTEVIDEO, UY
        </div>
      </header>

      <section
        id="inicio"
        className="pointer-events-none relative z-10 mx-auto flex min-h-[calc(100dvh-72px)] max-w-[1400px] flex-col justify-between gap-8 px-5 pb-5 pt-8 sm:px-8 sm:pb-8 lg:pt-0"
      >
        <nav
          aria-label="Explore the court"
          className="pointer-events-auto flex flex-wrap items-center gap-2 self-end lg:absolute lg:bottom-8 lg:left-8"
        >
          <span className="mr-1 font-mono text-[9px] tracking-[0.13em] text-stone-500">
            EXPLORE THE COURT
          </span>
          <button
            type="button"
            aria-label="Return to overview"
            aria-pressed={sceneFocus === 'overview'}
            onClick={() => setSceneFocus('overview')}
            className={`inline-flex min-h-9 items-center gap-2 border px-3 text-[10px] backdrop-blur-md transition active:scale-[0.98] ${
              sceneFocus === 'overview'
                ? 'border-[#bd694b]/70 bg-[#bd694b]/10 text-white'
                : 'border-white/10 bg-[#151716]/65 text-stone-300 hover:border-white/30 hover:text-white'
            }`}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
            Overview
          </button>
          {[
            { panel: 'profile' as const, label: 'Profile', code: '00' },
            { panel: 'experience' as const, label: 'Experience', code: '01' },
            { panel: 'projects' as const, label: 'Projects', code: '02' },
            { panel: 'skills' as const, label: 'Skills', code: '03' },
            { panel: 'contact' as const, label: 'Contact', code: '04' },
          ].map((item) => (
            <button
              type="button"
              key={item.panel}
              aria-pressed={sceneFocus === item.panel}
              onClick={() => openPanel(item.panel)}
              className={`inline-flex min-h-9 items-center gap-2 border px-3 text-[10px] backdrop-blur-md transition active:scale-[0.98] ${
                sceneFocus === item.panel
                  ? 'border-[#bd694b]/70 bg-[#bd694b]/10 text-white'
                  : 'border-white/10 bg-[#151716]/65 text-stone-300 hover:border-[#bd694b]/60 hover:text-white'
              }`}
            >
              <span className="font-mono text-[#df9574]">{item.code}</span>
              {item.label}
            </button>
          ))}
          {shotsAttempted > 0 && (
            <span
              aria-live="polite"
              className="inline-flex min-h-9 items-center border border-white/10 bg-[#151716]/65 px-3 font-mono text-[9px] tracking-[0.08em] text-stone-400"
            >
              {shotStatus === 'shooting'
                ? `SHOT IN PROGRESS · MADE ${shotsMade}/${shotsAttempted}`
                : `SHOT MADE · ${shotsMade}/${shotsAttempted}`}
            </span>
          )}
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation()
              shoot()
            }}
            disabled={shotStatus === 'shooting'}
            className="inline-flex min-h-9 items-center gap-2 bg-[#bd694b] px-3 text-[10px] font-medium text-[#1c1715] transition hover:bg-[#d28060] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
          >
            <Crosshair aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
            {shotStatus === 'shooting'
              ? 'Shot in the air...'
              : shotStatus === 'made'
                ? 'Shoot again'
                : 'Shoot'}
          </button>
          <span className="inline-flex w-full items-center gap-2 pt-1 font-mono text-[9px] tracking-[0.08em] text-stone-500 sm:w-auto sm:pl-2 sm:pt-0">
            <Crosshair
              aria-hidden="true"
              className="size-3 shrink-0 text-[#df9574]"
              strokeWidth={1.5}
            />
            DRAG TO ORBIT · RIGHT-DRAG / TWO-FINGER DRAG TO PAN · SCROLL / PINCH TO ZOOM · CLICK BALL TO SHOOT
          </span>
        </nav>
      </section>

      <footer className="pointer-events-none absolute bottom-2 right-5 z-10 hidden font-mono text-[9px] tracking-[0.1em] text-stone-600 sm:block">
        INTERACTIVE CV · 01—03
      </footer>

      <ContentModal
        panel={activePanel}
        onClose={closeModal}
        onOpen={openPanel}
      />
    </main>
  )
}

export default App
