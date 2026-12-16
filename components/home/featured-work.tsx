'use client'

import { useState } from 'react'
import { motion, useReducedMotion, type MotionProps } from 'framer-motion'
import { ArrowUpRight, Eye } from 'lucide-react'
import { WORKS } from '@/lib/data/works'
import type { Work, WorkColor } from '@/lib/data/works'
import { WorkCard } from '@/components/work/work-card'
import { WorkLightbox } from '@/components/work/work-lightbox'
import { ShotTile } from '@/components/work/shot-tile'
import { TransitionLink } from '@/components/layout/page-transition'
import { SectionEyebrow } from '@/components/ui/section-eyebrow'
import {
  CrayonScribble,
  CrayonStar,
  CrayonUnderline,
} from '@/components/ui/crayon-doodle'

const COLOR_CLASS: Record<WorkColor, string> = {
  teal: 'bg-teal text-cream',
  gold: 'bg-gold text-ink',
  pink: 'bg-pink text-cream',
  purple: 'bg-purple text-cream',
}

const COLOR_HEX: Record<WorkColor, string> = {
  teal: '#10938C',
  gold: '#F6B93E',
  pink: '#FF3D8A',
  purple: '#6E3FA6',
}

// Each screenshot in the fan: resting pose, then a wider pose on hover.
const FAN = [
  '-rotate-6 group-hover/stage:-rotate-[10deg] group-hover/stage:-translate-x-4',
  'z-10 -translate-y-3 group-hover/stage:-translate-y-6',
  'rotate-6 group-hover/stage:rotate-[10deg] group-hover/stage:translate-x-4',
]

const TILTS = ['-0.8deg', '0.6deg', '-0.5deg']

const pad = (n: number) => String(n).padStart(2, '0')

/** Scroll-in animation, skipped entirely for reduced-motion users. */
function useRise() {
  const reduce = useReducedMotion()
  return (i = 0): MotionProps =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-8% 0px' },
          transition: {
            delay: i * 0.1,
            type: 'spring',
            stiffness: 140,
            damping: 20,
          },
        }
}

/* ────────────────────────────────────────────────────────────
   Lead story: the first work, shown large with a fan of screens
   ──────────────────────────────────────────────────────────── */

function LeadWork({
  work,
  onOpen,
}: {
  work: Work
  onOpen: (w: Work, index?: number) => void
}) {
  const rise = useRise()
  const shots = work.images.slice(0, 3)
  const extra = work.images.length - shots.length

  return (
    <motion.article {...rise()} className='relative mt-14'>
      <CrayonStar
        color={COLOR_HEX[work.color]}
        className='pointer-events-none absolute -left-4 -top-8 z-10 hidden h-14 w-14 -rotate-12 sm:block'
      />

      <div className='grid overflow-hidden border-[4px] border-ink bg-cream shadow-[10px_10px_0_#14110F] lg:grid-cols-[1fr_1.05fr]'>
        {/* story side */}
        <div
          className={`relative flex flex-col p-6 sm:p-9 ${COLOR_CLASS[work.color]}`}
        >
          {/* giant outlined number */}
          <span
            aria-hidden
            className='comic pointer-events-none absolute -bottom-10 -right-2 select-none text-[11rem] leading-none'
            style={{
              WebkitTextStroke: '3px currentColor',
              color: 'transparent',
              opacity: 0.18,
            }}
          >
            01
          </span>

          <div className='relative flex flex-wrap items-center gap-3'>
            <span className='inline-block border-[3px] border-ink bg-cream px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-ink'>
              {work.slug}
            </span>
            <span className='comic rotate-3 border-[3px] border-ink bg-[#F7E64B] px-2 text-sm tracking-wider text-ink shadow-[3px_3px_0_#14110F]'>
              FEATURED
            </span>
          </div>

          <h3 className='relative mt-6 font-display text-4xl leading-[0.95] sm:text-5xl'>
            {work.title}
          </h3>
          <p className='relative mt-3 text-base font-semibold opacity-90 sm:text-lg'>
            {work.tagline}
          </p>
          <p className='relative mt-4 line-clamp-3 max-w-md text-sm leading-relaxed opacity-85'>
            {work.description}
          </p>

          <ul className='relative mt-6 flex flex-wrap gap-2'>
            {work.tags.map((t) => (
              <li
                key={t}
                className='border-[2px] border-ink bg-cream px-2 py-1 font-mono text-[11px] font-bold text-ink'
              >
                {t}
              </li>
            ))}
          </ul>

          <div className='relative mt-auto flex flex-wrap gap-3 pt-8'>
            <TransitionLink
              href={work.slug}
              className='inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-4 py-2.5 font-bold text-cream shadow-[4px_4px_0_#F3ECDC] transition-transform hover:-translate-y-0.5'
            >
              Open case study
              <ArrowUpRight size={18} strokeWidth={2.5} />
            </TransitionLink>
            <button
              type='button'
              onClick={() => onOpen(work, 0)}
              className='inline-flex items-center gap-2 border-[3px] border-ink bg-cream px-4 py-2.5 font-bold text-ink shadow-[4px_4px_0_#14110F] transition-transform hover:-translate-y-0.5'
            >
              <Eye size={18} strokeWidth={2.5} />
              Peek at screens
            </button>
          </div>
        </div>

        {/* stage side: fanned screenshots */}
        <div
          className='group/stage relative grid min-h-[22rem] place-items-center overflow-hidden border-t-[4px] border-ink px-6 py-14 lg:border-l-[4px] lg:border-t-0'
          style={{
            backgroundImage:
              'radial-gradient(rgba(20,17,15,.14) 1.5px, transparent 1.5px)',
            backgroundSize: '16px 16px',
          }}
        >
          <div className='flex items-center'>
            {shots.map((src, i) => (
              <button
                key={src}
                type='button'
                onClick={() => onOpen(work, i)}
                aria-label={`Open ${work.title} screenshot ${i + 1}`}
                className={`relative aspect-[9/16] h-64 shrink-0 border-[3px] border-ink bg-cream shadow-[5px_5px_0_#14110F] transition-transform duration-300 ease-out first:ml-0 -ml-12 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none sm:-ml-14 sm:h-80 lg:h-[24rem] ${FAN[i]} ${
                  i === 2 ? 'hidden sm:block' : ''
                }`}
              >
                <div className='absolute inset-1.5'>
                  <ShotTile
                    src={src}
                    index={i}
                    color={work.color}
                    label={`${work.title} shot ${i + 1}`}
                  />
                </div>
              </button>
            ))}
          </div>

          <p
            aria-hidden
            className='comic absolute bottom-3 left-4 text-xs tracking-widest text-ink/50'
          >
            TAP A SCREEN TO ZOOM
          </p>

          {extra > 0 && (
            <button
              type='button'
              onClick={() => onOpen(work, shots.length)}
              className='comic absolute bottom-3 right-4 -rotate-3 border-[3px] border-ink bg-ink px-2 py-0.5 text-sm tracking-wider text-cream'
            >
              +{extra} MORE
            </button>
          )}
        </div>
      </div>
    </motion.article>
  )
}

/* ────────────────────────────────────────────────────────────
   Section
   ──────────────────────────────────────────────────────────── */

export function FeaturedWork() {
  const rise = useRise()
  const [active, setActive] = useState<{ work: Work; index: number } | null>(
    null,
  )

  const featured = WORKS.slice(0, 4)
  const [lead, ...rest] = featured
  const remaining = WORKS.length - featured.length
  const open = (work: Work, index?: number) =>
    setActive({ work, index: index ?? 0 })

  return (
    <section
      id='work'
      className='relative isolate overflow-x-clip border-b-[6px] border-ink bg-paper px-6 py-20 sm:px-10 sm:py-24'
      style={{
        backgroundImage:
          'radial-gradient(rgba(20,17,15,.09) 1.5px, transparent 1.5px)',
        backgroundSize: '24px 24px',
      }}
    >
      <CrayonScribble
        color='#F6B93E'
        className='pointer-events-none absolute right-10 top-8 hidden h-14 w-24 sm:block'
      />

      <div className='mx-auto max-w-6xl'>
        {/* header */}
        <div className='flex flex-wrap items-end justify-between gap-6'>
          <div>
            <SectionEyebrow label='selected work' color='pink' rotate={2} />
            <h2 className='mt-5 font-display text-4xl leading-[0.95] text-ink sm:text-6xl'>
              <span className='relative inline-block'>
                Products,
                <CrayonUnderline
                  color='#FF3D8A'
                  className='pointer-events-none absolute -bottom-2 left-0 h-3 w-full'
                />
              </span>{' '}
              not mockups.
            </h2>
            <p className='mt-5 max-w-md text-base text-ink/70'>
              Things I&apos;ve built and shipped. Tap any screenshot to look
              closer.
            </p>
          </div>

          <div className='hidden flex-col items-end gap-3 sm:flex'>
            {remaining > 0 && (
              <p className='font-mono text-xs font-bold text-ink/60'>
                SHOWING {pad(featured.length)} OF {pad(WORKS.length)}
              </p>
            )}
            <TransitionLink
              href='/work'
              className='inline-flex items-center gap-2 border-[3px] border-ink bg-cream px-5 py-3 font-bold text-ink shadow-brutal-sm transition-transform hover:-translate-y-0.5'
            >
              View all work
              <ArrowUpRight size={18} strokeWidth={2.5} />
            </TransitionLink>
          </div>
        </div>

        {/* lead story */}
        {lead && <LeadWork work={lead} onOpen={open} />}

        {/* the rest */}
        {rest.length > 0 && (
          <div className='mt-14 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3'>
            {rest.map((w, i) => (
              <motion.div key={w.id} {...rise(i)}>
                <div
                  style={
                    { '--r': TILTS[i % TILTS.length] } as React.CSSProperties
                  }
                  className='group/item relative lg:rotate-[var(--r)] lg:transition-[rotate] lg:duration-200 lg:hover:rotate-0 motion-reduce:transition-none'
                >
                  {/* numbered tab, like a comic issue number */}
                  <span
                    aria-hidden
                    className='comic absolute -top-4 left-5 z-10 -rotate-3 border-[3px] border-ink bg-[#F7E64B] px-2 text-sm tracking-wider text-ink shadow-[3px_3px_0_#14110F]'
                  >
                    NO.{pad(i + 2)}
                  </span>
                  <WorkCard work={w} onOpen={open} />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* more in the drawer */}
        {remaining > 0 && (
          <motion.div {...rise()}>
            <TransitionLink
              href='/work'
              className='group mt-14 flex items-center justify-between gap-4 border-[3px] border-dashed border-ink bg-cream/70 px-5 py-4 text-ink transition-colors hover:bg-gold sm:px-7 sm:py-5'
            >
              <span className='font-display text-xl sm:text-2xl'>
                There&apos;s more in the drawer.
                <span className='ml-3 font-mono text-xs font-bold text-ink/60 sm:text-sm'>
                  +{remaining} {remaining === 1 ? 'project' : 'projects'}
                </span>
              </span>
              <span className='grid h-11 w-11 shrink-0 place-items-center border-[3px] border-ink bg-ink text-cream transition-transform duration-200 group-hover:rotate-45'>
                <ArrowUpRight size={20} strokeWidth={2.5} />
              </span>
            </TransitionLink>
          </motion.div>
        )}
      </div>

      {active && (
        <WorkLightbox
          work={active.work}
          initialIndex={active.index}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  )
}
