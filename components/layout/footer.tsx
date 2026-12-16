'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, Check, Copy, GitBranch, Mail, Phone } from 'lucide-react'
import { SectionEyebrow } from '@/components/ui/section-eyebrow'
import { CrayonUnderline } from '@/components/ui/crayon-doodle'

const INK = '#14110F'
const CREAM = '#F3ECDC'
const C = {
  teal: '#10938C',
  gold: '#F6B93E',
  pink: '#FF3D8A',
  purple: '#6E3FA6',
  blue: '#4169FF',
  orange: '#FF6338',
  yellow: '#F7E64B',
}

const EMAIL = 'SarinnaRezanezhadfard@gmail.com'
const PHONE = '+98 993 802 3855'
const PHONE_HREF = 'tel:+989938023855'
const GITHUB = 'github.com/Sarina-R'

const STICKER =
  'flex items-center gap-2 border-[3px] border-ink px-5 py-3 font-bold text-ink shadow-[5px_5px_0_#14110F] transition-[translate,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[8px_8px_0_#14110F] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none'

function Float({
  children,
  dy = 10,
  rot = 6,
  dur = 6,
  delay = 0,
  reduce,
}: {
  children: ReactNode
  dy?: number
  rot?: number
  dur?: number
  delay?: number
  reduce: boolean
}) {
  return (
    <motion.g
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      animate={reduce ? undefined : { y: [0, -dy, 0], rotate: [0, rot, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {children}
    </motion.g>
  )
}

function Plus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap='round'>
      <path d='M0 -14 V14 M-14 0 H14' stroke={INK} strokeWidth='9' />
      <path d='M0 -14 V14 M-14 0 H14' stroke={CREAM} strokeWidth='4' />
    </g>
  )
}

function Collage({ reduce }: { reduce: boolean }) {
  const uid = useId().replace(/:/g, '')
  const dots = `dots-${uid}`
  const stripes = `stripes-${uid}`
  const sw = 4

  return (
    <svg
      viewBox='0 0 400 420'
      className='mx-auto w-full max-w-[300px] overflow-visible sm:max-w-[420px]'
      aria-hidden
    >
      <defs>
        <pattern id={dots} width='10' height='10' patternUnits='userSpaceOnUse'>
          <circle cx='3' cy='3' r='1.8' fill={INK} />
        </pattern>
        <pattern
          id={stripes}
          width='14'
          height='14'
          patternUnits='userSpaceOnUse'
          patternTransform='rotate(45)'
        >
          <rect width='6' height='14' fill={INK} />
        </pattern>
      </defs>

      {/* orange ring */}
      <Float reduce={reduce} dy={8} rot={-10} dur={7}>
        <circle
          cx='80'
          cy='60'
          r='42'
          fill='none'
          stroke={INK}
          strokeWidth='22'
        />
        <circle
          cx='80'
          cy='60'
          r='42'
          fill='none'
          stroke={C.orange}
          strokeWidth='13'
        />
      </Float>

      {/* big pink circle with halftone */}
      <Float reduce={reduce} dy={12} rot={4} dur={8}>
        <circle cx='182' cy='182' r='105' fill={INK} />
        <circle
          cx='170'
          cy='170'
          r='105'
          fill={C.pink}
          stroke={INK}
          strokeWidth={sw}
        />
        <circle
          cx='170'
          cy='170'
          r='101'
          fill={`url(#${dots})`}
          opacity='0.28'
        />
        <Plus x={252} y={206} s={1.1} />
      </Float>

      {/* purple triangle */}
      <Float reduce={reduce} dy={10} rot={-8} dur={6.5} delay={0.6}>
        <path d='M312 40 L397 185 L227 185 Z' fill={INK} />
        <path
          d='M300 30 L385 175 L215 175 Z'
          fill={C.purple}
          stroke={INK}
          strokeWidth={sw}
          strokeLinejoin='round'
        />
      </Float>

      {/* striped blue square */}
      <Float reduce={reduce} dy={9} rot={14} dur={7.5} delay={0.3}>
        <rect x='267' y='242' width='110' height='110' fill={INK} />
        <rect
          x='255'
          y='230'
          width='110'
          height='110'
          fill={C.blue}
          stroke={INK}
          strokeWidth={sw}
        />
        <rect
          x='255'
          y='230'
          width='110'
          height='110'
          fill={`url(#${stripes})`}
          opacity='0.35'
        />
      </Float>

      {/* teal half-disc */}
      <Float reduce={reduce} dy={7} rot={-5} dur={9} delay={0.9}>
        <path d='M50 408 A80 80 0 0 1 210 408 Z' fill={INK} />
        <path
          d='M40 400 A80 80 0 0 1 200 400 Z'
          fill={C.teal}
          stroke={INK}
          strokeWidth={sw}
          strokeLinejoin='round'
        />
        <circle
          cx='120'
          cy='372'
          r='14'
          fill={C.yellow}
          stroke={INK}
          strokeWidth='3.5'
        />
      </Float>

      {/* squiggle */}
      <Float reduce={reduce} dy={6} rot={0} dur={5} delay={0.2}>
        <path
          d='M215 392 q15 -26 30 0 t30 0 t30 0 t30 0 t30 0'
          fill='none'
          stroke={INK}
          strokeWidth='7'
          strokeLinecap='round'
        />
      </Float>

      {/* confetti */}
      <Float reduce={reduce} dy={14} rot={0} dur={4.5}>
        <circle
          cx='28'
          cy='140'
          r='8'
          fill={CREAM}
          stroke={INK}
          strokeWidth='3'
        />
        <circle
          cx='238'
          cy='20'
          r='7'
          fill={CREAM}
          stroke={INK}
          strokeWidth='3'
        />
        <circle
          cx='214'
          cy='302'
          r='7'
          fill={C.pink}
          stroke={INK}
          strokeWidth='3'
        />
      </Float>
      <Float reduce={reduce} dy={8} rot={30} dur={6} delay={0.5}>
        <Plus x={34} y={218} />
      </Float>
      <Float reduce={reduce} dy={8} rot={-30} dur={5.5} delay={0.4}>
        <Plus x={380} y={296} s={0.8} />
      </Float>
    </svg>
  )
}

export function Footer() {
  const reduce = useReducedMotion() ?? false
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard blocked: the mailto link still works, so fail quietly
    }
  }

  return (
    <footer className='relative isolate overflow-x-clip'>
      {/* ───────── poster panel ───────── */}
      <div
        className='relative isolate overflow-hidden border-t-[6px] border-ink px-6 pb-20 pt-16 sm:px-10 sm:pt-20'
        style={{
          backgroundColor: C.gold,
          backgroundImage:
            'radial-gradient(rgba(20,17,15,.16) 1.5px, transparent 1.5px)',
          backgroundSize: '22px 22px',
        }}
      >
        {/* corner shapes */}
        <span
          aria-hidden
          className='absolute -right-10 bottom-24 -z-10 hidden h-28 w-28 rounded-full border-[4px] border-ink bg-orange lg:block'
        />

        <div className='mx-auto max-w-6xl'>
          <div className='grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]'>
            <div>
              <SectionEyebrow label='say hi' color='purple' rotate={-2} />

              <h2 className='relative isolate mt-5 font-display text-[clamp(2.6rem,8vw,5.6rem)] leading-[0.98] tracking-tight text-ink'>
                <span className='block'>Let&apos;s build</span>
                <span className='relative inline-block'>
                  <i
                    aria-hidden
                    className='absolute -inset-x-2 bottom-[0.06em] top-[0.4em] -z-10 -skew-x-6 bg-pink'
                  />
                  something
                </span>
                <span className='relative block w-fit'>
                  <span className='relative inline-block -rotate-2 border-[4px] border-ink bg-cream px-3 shadow-[6px_6px_0_#14110F]'>
                    sharp.
                  </span>
                  <CrayonUnderline
                    color={C.teal}
                    className='pointer-events-none absolute -bottom-3 left-0 h-3 w-full'
                    delay={0.3}
                  />
                </span>
              </h2>

              <p className='mt-8 max-w-md text-base font-medium text-ink/80 sm:text-lg'>
                A project, a role, or just an idea you&apos;re curious about?
                Tell me what you&apos;re making. I&apos;d love to hear about it.
              </p>
            </div>

            <Collage reduce={reduce} />
          </div>

          {/* contact stickers */}
          <div className='mt-14 flex flex-wrap items-stretch gap-4 sm:gap-5'>
            <div className='flex min-w-0 max-w-full sm:-rotate-1'>
              <a
                href={`mailto:${EMAIL}`}
                className={`${STICKER} min-w-0 break-all bg-pink`}
              >
                <Mail size={18} className='shrink-0' /> {EMAIL}
              </a>
              <button
                type='button'
                onClick={copyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                className='relative grid w-12 shrink-0 place-items-center border-[3px] border-l-0 border-ink bg-cream shadow-[5px_5px_0_#14110F] transition-colors hover:bg-teal'
              >
                {copied ? (
                  <Check size={18} strokeWidth={3} />
                ) : (
                  <Copy size={18} />
                )}
                <span
                  aria-live='polite'
                  className={`comic pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 -rotate-[4deg] whitespace-nowrap border-[3px] border-ink bg-teal px-2 text-sm tracking-wider text-ink transition-[opacity,scale] duration-200 ${
                    copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                  }`}
                >
                  {copied ? 'COPIED!' : ''}
                </span>
              </button>
            </div>

            <a href={PHONE_HREF} className={`${STICKER} bg-cream sm:rotate-1`}>
              <Phone size={18} />
              <span dir='ltr'>{PHONE}</span>
            </a>

            <a
              href={`https://${GITHUB}`}
              target='_blank'
              rel='noreferrer'
              className={`${STICKER} bg-teal sm:-rotate-[0.5deg]`}
            >
              <GitBranch size={18} /> {GITHUB}
            </a>
          </div>
        </div>
      </div>

      {/* ───────── color stripe + signature bar ───────── */}
      <div aria-hidden className='flex h-3.5 border-t-[6px] border-ink'>
        {[C.teal, C.gold, C.pink, C.purple, C.blue, C.orange].map((c) => (
          <i key={c} className='flex-1' style={{ background: c }} />
        ))}
      </div>
    </footer>
  )
}
