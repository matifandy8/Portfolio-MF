import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
} from 'lucide-react'
import type { PanelName } from '../types'
import { experience, playerStats, projects } from '../data/portfolio'
import { ContactPanel } from './ContactPanel'

export function PanelContent({
  panel,
  onOpen,
}: {
  panel: PanelName
  onOpen: (panel: PanelName) => void
}) {
  if (panel === 'contact') return <ContactPanel />

  if (panel === 'profile') {
    return (
      <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <div>
            <h3 className="text-xl tracking-tight text-stone-100">
              Matías Fandiño
            </h3>
            <p className="mt-1 text-sm text-stone-400">
              Developer · Educator
            </p>
          </div>
          <div className="space-y-5 border-t border-white/10 pt-5">
            <div className="flex gap-3">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-[#df9574]"
                strokeWidth={1.5}
              />
              <div>
                <p className="text-sm text-stone-200">Montevideo, Uruguay</p>
                <p className="mt-1 text-xs text-stone-500">LATAM · UTC−3</p>
              </div>
            </div>
            <div className="flex gap-3">
              <BriefcaseBusiness
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-[#df9574]"
                strokeWidth={1.5}
              />
              <div>
                <p className="text-sm text-stone-200">
                  Development &amp; teaching
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  Product · code · thinking
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <GraduationCap
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-[#df9574]"
                strokeWidth={1.5}
              />
              <div>
                <p className="text-sm text-stone-200">Education</p>
                <p className="mt-1 text-xs text-stone-500">
                  Academic details coming soon
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-5 font-mono text-[10px] tracking-[0.16em] text-stone-500">
            PLAYER SKILLS
          </p>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {playerStats.map((stat) => (
              <div
                key={stat.code}
                className="grid gap-3 py-4 sm:grid-cols-[64px_1fr]"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-sm text-[#df9574]">
                    {stat.code}
                  </span>
                  <span className="text-[10px] tracking-[0.12em] text-stone-500">
                    {stat.label}
                  </span>
                </div>
                <p className="text-sm leading-6 text-stone-300">
                  {stat.skills.join(' · ')}
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onOpen('skills')}
            className="mt-5 inline-flex min-h-10 w-full items-center justify-between border border-white/10 px-3 text-left text-xs text-stone-300 transition hover:border-[#bd694b]/60 hover:text-white active:scale-[0.99]"
          >
            Open player stats
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 text-[#df9574]"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    )
  }

  if (panel === 'projects') {
    return (
      <>
        <div className="grid gap-3 sm:grid-cols-2">
          {projects.map((project) => (
            <motion.article
              layout
              key={project.index}
              className="group border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-[#bd694b]/55 hover:bg-white/[0.045]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#df9574]">
                  {project.index}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-stone-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#df9574]"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-8 text-[10px] tracking-[0.14em] text-stone-500">
                {project.type}
              </p>
              <h3 className="mt-2 text-xl tracking-tight text-stone-100">
                {project.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-stone-400">
                {project.description}
              </p>
              <span className="mt-5 inline-flex border border-white/10 px-2 py-1 font-mono text-[10px] text-stone-300">
                {project.tag}
              </span>
            </motion.article>
          ))}
        </div>
        <p className="mt-5 text-xs text-stone-500">
          Selected projects · more details coming soon.
        </p>
      </>
    )
  }

  if (panel === 'experience') {
    return (
      <div className="divide-y divide-white/10 border-t border-white/10">
        {experience.map((item) => (
          <motion.article
            layout
            key={item.period}
            className="grid gap-2 py-4 sm:grid-cols-[48px_1fr] sm:gap-4"
          >
            <span className="pt-1 font-mono text-xs text-[#df9574]">
              {item.period}
            </span>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base text-stone-100">{item.role}</h3>
                <p className="text-xs text-stone-500">{item.company}</p>
              </div>
              <p className="mt-1 text-sm leading-6 text-stone-400">
                {item.detail}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {playerStats.map((stat) => (
        <motion.article
          layout
          key={stat.code}
          className="border-t border-white/10 pt-4"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-sm text-[#df9574]">{stat.code}</span>
            <h3 className="text-xs tracking-[0.16em] text-stone-300">
              {stat.label}
            </h3>
          </div>
          <ul className="mt-4 space-y-2">
            {stat.skills.map((skill) => (
              <li key={skill} className="text-sm text-stone-400">
                {skill}
              </li>
            ))}
          </ul>
        </motion.article>
      ))}
      <p className="text-xs leading-5 text-stone-500 sm:col-span-3">
        PTS, AST, and REB organize my areas of play; they are not performance
        metrics.
      </p>
    </div>
  )
}
