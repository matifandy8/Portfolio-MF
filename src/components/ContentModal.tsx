import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Modal } from '../Modal'
import type { PanelName } from '../types'
import { PanelContent } from './PanelContent'

const panelMeta: Record<
  PanelName,
  { kicker: string; title: string }
> = {
  projects: { kicker: '02 / PLAYS', title: 'Selected projects' },
  experience: { kicker: '01 / CAREER', title: 'Career on the court' },
  skills: { kicker: '03 / BOX SCORE', title: 'Player stats' },
  profile: { kicker: '00 / PLAYER PROFILE · 2026', title: 'About the player' },
  contact: { kicker: '04 / COURTSIDE', title: 'Let’s connect' },
}

export function ContentModal({
  panel,
  onClose,
  onOpen,
}: {
  panel: PanelName | null
  onClose: () => void
  onOpen: (panel: PanelName) => void
}) {
  return (
    <AnimatePresence>
      {panel && (
        <Modal
          onClose={onClose}
          focusKey={panel}
          labelledBy="panel-title"
        >
          <motion.section
            layout
            className="my-auto w-full max-w-3xl border border-white/10 bg-[#1b1e1c]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.07)] sm:p-8"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          >
            <div className="mb-7 flex items-start justify-between gap-6 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#df9574]">
                  {panelMeta[panel].kicker}
                </p>
                <h2
                  id="panel-title"
                  className="mt-2 text-2xl tracking-tight text-stone-100 sm:text-3xl"
                >
                  {panelMeta[panel].title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="grid size-10 shrink-0 place-items-center border border-white/10 text-stone-300 transition hover:border-white/30 hover:text-white active:scale-[0.98]"
              >
                <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </button>
            </div>
            <PanelContent panel={panel} onOpen={onOpen} />
          </motion.section>
        </Modal>
      )}
    </AnimatePresence>
  )
}
