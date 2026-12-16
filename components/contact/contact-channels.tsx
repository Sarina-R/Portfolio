'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  GitBranch,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from 'lucide-react'
import { SITE } from '@/lib/site'

type Channel = {
  key: string
  kicker: string
  icon: LucideIcon
  label: ReactNode
  href: string
  external?: boolean
  copy?: string
}

const CHANNELS: Channel[] = [
  {
    key: 'email',
    kicker: 'Email',
    icon: Mail,
    label: SITE.email,
    href: `mailto:${SITE.email}`,
    copy: SITE.email,
  },
  {
    key: 'phone',
    kicker: 'Phone',
    icon: Phone,
    label: <span dir='ltr'>{SITE.phone}</span>,
    href: SITE.phoneHref,
    copy: SITE.phone,
  },
  {
    key: 'github',
    kicker: 'GitHub',
    icon: GitBranch,
    label: SITE.github,
    href: SITE.githubUrl,
    external: true,
  },
]

const KICKER =
  'block font-mono text-[10px] font-bold uppercase tracking-widest text-ink/55'
const VALUE = 'block break-all text-sm font-bold text-ink sm:text-[15px]'

/** Live local time, rendered only after mount so server and client HTML match. */
function useLocalTime() {
  const [time, setTime] = useState<[string, string] | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: SITE.timeZone,
    })
    const tick = () => {
      const parts = fmt.formatToParts(new Date())
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '--'
      setTime([get('hour'), get('minute')])
    }
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function ContactChannels() {
  const time = useLocalTime()
  const [copied, setCopied] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(null), 1800)
    } catch {
      // clipboard blocked: the link itself still works
    }
  }

  return (
    <ul className='border-4 border-ink bg-[#F3ECDC] shadow-[6px_6px_0_#14110F]'>
      {CHANNELS.map(
        ({ key, kicker, icon: Icon, label, href, external, copy: text }) => (
          <li
            key={key}
            className='relative flex items-stretch border-b-[3px] border-ink'
          >
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
              className='group flex min-w-0 flex-1 items-center gap-4 px-4 py-3.5 transition-colors hover:bg-[#F7E64B] focus-visible:bg-[#F7E64B] focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-ink'
            >
              <Icon size={20} strokeWidth={2.4} className='shrink-0 text-ink' />
              <span className='min-w-0'>
                <span className={KICKER}>{kicker}</span>
                <span className={VALUE}>{label}</span>
              </span>
              <ArrowUpRight
                size={18}
                strokeWidth={2.6}
                className='ml-auto shrink-0 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
              />
            </a>

            {text && (
              <button
                type='button'
                onClick={() => copy(key, text)}
                aria-label={
                  copied === key ? 'Copied' : `Copy ${kicker.toLowerCase()}`
                }
                className='grid w-12 shrink-0 place-items-center border-l-[3px] border-ink text-ink transition-colors hover:bg-teal focus-visible:bg-teal focus-visible:outline-none'
              >
                {copied === key ? (
                  <Check size={18} strokeWidth={3} />
                ) : (
                  <Copy size={18} strokeWidth={2.4} />
                )}
              </button>
            )}

            <span
              aria-live='polite'
              className={`comic pointer-events-none absolute -top-3 right-14 z-10 -rotate-3 whitespace-nowrap border-[3px] border-ink bg-teal px-2 text-sm tracking-wider text-ink transition-[opacity,scale] duration-200 ${
                copied === key ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              }`}
            >
              {copied === key ? 'COPIED!' : ''}
            </span>
          </li>
        ),
      )}

      {/* location + live clock */}
      <li className='flex items-center gap-4 px-4 py-3.5'>
        <MapPin size={20} strokeWidth={2.4} className='shrink-0 text-ink' />
        <span className='min-w-0'>
          <span className={KICKER}>Based in</span>
          <span className={VALUE}>{SITE.location}</span>
        </span>
        <span className='ml-auto flex items-center gap-2'>
          <span
            aria-label={
              time ? `Local time ${time[0]}:${time[1]}` : 'Local time'
            }
            className='bg-ink px-2 py-1 font-mono text-sm font-bold tabular-nums text-[#F3ECDC]'
          >
            {time ? time[0] : '--'}
            <span className='animate-pulse motion-reduce:animate-none'>:</span>
            {time ? time[1] : '--'}
          </span>
          <span className='hidden font-mono text-[10px] font-bold uppercase tracking-widest text-ink/55 sm:inline'>
            local
          </span>
        </span>
      </li>
    </ul>
  )
}
