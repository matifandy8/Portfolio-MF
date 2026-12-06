import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'

export const CONTACT_EMAIL = 'matifandy@gmail.com'

const contactLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/matiasfandino/?isSelfProfile=true',
  },
  { label: 'GitHub', href: 'https://github.com/matifandy8' },
]

export function ContactPanel() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  )

  useEffect(() => {
    if (copyStatus !== 'copied') return
    const timeoutId = window.setTimeout(() => setCopyStatus('idle'), 2200)
    return () => window.clearTimeout(timeoutId)
  }, [copyStatus])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p className="max-w-xl text-sm leading-6 text-stone-400">
          Have a project, teaching opportunity, or just want to talk basketball
          and technology? Send me a note.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-6 inline-flex min-h-11 items-center gap-3 text-lg text-stone-100 transition hover:text-[#df9574] sm:text-xl"
        >
          <Mail
            aria-hidden="true"
            className="size-5 text-[#df9574]"
            strokeWidth={1.5}
          />
          {CONTACT_EMAIL}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 text-stone-500"
            strokeWidth={1.5}
          />
        </a>
        <nav
          aria-label="Social profiles"
          className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4"
        >
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-2 text-xs text-stone-400 transition hover:text-stone-100"
            >
              {link.label}
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 text-[#df9574]"
                strokeWidth={1.5}
              />
            </a>
          ))}
        </nav>
        {copyStatus === 'error' && (
          <p role="alert" className="mt-3 text-xs text-[#df9574]">
            Could not access the clipboard. Select and copy the email address
            instead.
          </p>
        )}
      </div>
      <div>
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="inline-flex min-h-10 items-center gap-2 border border-white/10 px-4 text-xs text-stone-300 transition hover:border-[#bd694b]/60 hover:text-white active:scale-[0.98]"
        >
          {copyStatus === 'copied' ? (
            <Check
              aria-hidden="true"
              className="size-4 text-[#df9574]"
              strokeWidth={1.5}
            />
          ) : (
            <Copy
              aria-hidden="true"
              className="size-4 text-[#df9574]"
              strokeWidth={1.5}
            />
          )}
          {copyStatus === 'copied' ? 'Email copied' : 'Copy email'}
        </button>
        <p
          aria-live="polite"
          className="mt-2 min-h-4 text-[10px] text-stone-500"
        >
          {copyStatus === 'copied'
            ? 'Ready to paste into your message.'
            : ''}
        </p>
      </div>
    </div>
  )
}
