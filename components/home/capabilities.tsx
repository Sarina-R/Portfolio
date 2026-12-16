'use client'

import { useRef, type CSSProperties } from 'react'
import Link from 'next/link'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionProps,
} from 'framer-motion'
import {
  Bot,
  Check,
  LayoutDashboard,
  Server,
  type LucideIcon,
} from 'lucide-react'
import { SectionEyebrow } from '@/components/ui/section-eyebrow'

/* ────────────────────────────────────────────────────────────
   Content
   The only part you should ever need to edit is this block.
   Levels: 3 = daily driver, 2 = comfortable, 1 = still learning.
   Move a tag up a level as you grow; the copy stays true.
   ──────────────────────────────────────────────────────────── */

const INK = '#14110F'
const CREAM = '#F3ECDC'
const DESK = '#4169FF'

type Level = 1 | 2 | 3

const LEVEL_LABEL: Record<Level, string> = {
  3: 'daily',
  2: 'comfortable',
  1: 'learning',
}

type Panel = {
  id: string
  caption: string
  title: string
  icon: LucideIcon
  color: string
  burst: string
  tilt: string
  points: string[]
  stack: { name: string; level: Level }[]
}

const PANELS: Panel[] = [
  {
    id: 'frontend',
    caption: 'PANEL 01',
    title: 'Where I feel at home.',
    icon: LayoutDashboard,
    color: '#F6B93E',
    burst: 'POP!',
    tilt: '-1.2deg',
    points: [
      'Interfaces in React and Next.js that are fast, accessible and close to the design.',
      'Right-to-left, Persian-first layouts, animation and design systems.',
    ],
    stack: [
      { name: 'React', level: 3 },
      { name: 'Next.js', level: 3 },
      { name: 'TypeScript', level: 3 },
      { name: 'Tailwind', level: 3 },
      { name: 'Framer Motion', level: 2 },
    ],
  },
  {
    id: 'backend',
    caption: 'PANEL 02',
    title: 'Leveling up fast.',
    icon: Server,
    color: '#10938C',
    burst: 'WIRED!',
    tilt: '0.8deg',
    points: [
      'APIs, auth and databases: enough to take a feature from the button to the table and back.',
      'Picking up something new on this side almost every month.',
    ],
    stack: [
      { name: 'Node.js', level: 2 },
      { name: 'Python', level: 2 },
      { name: 'PostgreSQL', level: 2 },
      { name: 'REST', level: 2 },
      { name: 'Docker', level: 1 },
    ],
  },
  {
    id: 'ai',
    caption: 'PANEL 03',
    title: 'Teaching it to talk.',
    icon: Bot,
    color: '#FF3D8A',
    burst: 'HI!',
    tilt: '-0.6deg',
    points: [
      'Chatbots on top of LLM APIs, with tool calling so they can do things, not just chat.',
      'Experimenting with retrieval (RAG) so answers come from real documents.',
    ],
    stack: [
      { name: 'OpenAI API', level: 2 },
      { name: 'Claude API', level: 2 },
      { name: 'Prompting', level: 2 },
      { name: 'LangChain', level: 1 },
      { name: 'RAG', level: 1 },
    ],
  },
]

// Edit this one list whenever your focus changes.
const NOW = [
  'Backend patterns',
  'AI agents and evals',
  'Shipping small side projects',
]

const RULES = [
  'Make it work, then make it nice, then make it fast.',
  'Accessible by default, right-to-left included.',
  'Ask why before how.',
  'Leave the code cleaner than I found it.',
]

/* ────────────────────────────────────────────────────────────
   Small pieces
   ──────────────────────────────────────────────────────────── */

function Wave({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`ktitle ${className ?? ''}`} aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} aria-hidden style={{ '--i': i } as CSSProperties}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      ))}
    </span>
  )
}

function Starburst({
  color,
  className,
}: {
  color: string
  className?: string
}) {
  return (
    <svg viewBox='0 0 100 100' className={className} aria-hidden>
      <path
        d='M50 0 L61 34 L94 13 L74 43 L100 50 L72 59 L94 88 L61 69 L50 100 L39 69 L6 88 L27 59 L0 50 L27 41 L6 12 L39 33 Z'
        fill={color}
        stroke={INK}
        strokeWidth='3'
        strokeLinejoin='round'
      />
    </svg>
  )
}

function LevelDots({ n }: { n: Level }) {
  return (
    <span className='inline-flex gap-0.5' aria-hidden>
      {[1, 2, 3].map((i) => (
        <i
          key={i}
          className={`h-1.5 w-1.5 rounded-full border border-[#14110F] ${
            i <= n ? 'bg-[#14110F]' : 'bg-transparent'
          }`}
        />
      ))}
    </span>
  )
}

/* ────────────────────────────────────────────────────────────
   Section
   ──────────────────────────────────────────────────────────── */

export function Capabilities() {
  const reduce = useReducedMotion() ?? false
  const sectionRef = useRef<HTMLElement>(null)

  // entrance animation, skipped entirely for reduced-motion users
  const rise = (i = 0): MotionProps =>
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

  // parallax doodles on the desk
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const s1y = useTransform(scrollYProgress, [0, 1], [60, -140])
  const s2y = useTransform(scrollYProgress, [0, 1], [-40, 120])
  const s1r = useTransform(scrollYProgress, [0, 1], [0, 100])
  const s2r = useTransform(scrollYProgress, [0, 1], [30, -80])

  return (
    <section
      ref={sectionRef}
      aria-labelledby='capabilities-heading'
      className='relative isolate overflow-x-clip border-b-[6px] border-[#14110F] pb-16 pt-20 sm:pt-24'
      style={{
        backgroundColor: DESK,
        backgroundImage:
          'radial-gradient(rgba(243,236,220,.18) 1.5px, transparent 1.5px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* desk doodles */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: s1y, rotate: s1r }}
        className='pointer-events-none absolute -right-4 top-24 -z-10 w-16 sm:right-[5%] sm:w-24'
      >
        <Starburst color='#F7E64B' />
      </motion.div>
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: s2y, rotate: s2r }}
        className='pointer-events-none absolute -left-3 bottom-40 -z-10 w-12 sm:left-[3%] sm:w-20'
      >
        <Starburst color='#FF3D8A' />
      </motion.div>

      <div className='mx-auto max-w-6xl px-6 sm:px-10'>
        {/* ───────── the notebook page ───────── */}
        <div
          className='relative border-[3px] border-[#14110F] py-10 pl-[3.25rem] pr-5 shadow-[10px_10px_0_#14110F] sm:pl-[5.5rem] sm:pr-10 sm:py-14'
          style={{
            backgroundColor: CREAM,
            backgroundImage:
              'linear-gradient(rgba(20,17,15,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(20,17,15,.07) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            color: INK,
          }}
        >
          {/* margin line */}
          <div
            aria-hidden
            className='absolute bottom-0 left-10 top-0 w-[2px] bg-[#FF3D8A]/60 sm:left-16'
          />
          {/* spiral binding */}
          <div
            aria-hidden
            className='absolute bottom-8 left-3 top-8 flex flex-col justify-between sm:left-5'
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className='relative block h-4 w-4 rounded-full border-[3px] border-[#14110F]'
                style={{ background: DESK }}
              >
                <i className='absolute -left-5 top-1/2 h-1.5 w-10 -translate-y-1/2 rounded-full bg-[#14110F]' />
              </span>
            ))}
          </div>

          {/* sticker */}
          <span
            aria-hidden
            className='comic absolute -top-5 right-4 rotate-[8deg] border-[3px] border-[#14110F] bg-[#F7E64B] px-3 py-1 text-sm tracking-wider shadow-[3px_3px_0_#14110F] sm:right-10 sm:text-base'
          >
            STILL LEARNING ✎
          </span>

          {/* header */}
          <SectionEyebrow label='what I do' color='teal' rotate={-2} />

          <h2
            id='capabilities-heading'
            className='relative isolate mt-6 font-display text-[clamp(1.9rem,7.2vw,4.4rem)] leading-[1.05] tracking-tight'
          >
            {['Frontend roots,', 'full-stack', 'curiosity.'].map((line, i) => (
              <motion.span key={line} className='block' {...rise(i)}>
                <span className='relative inline-block'>
                  {i > 0 && (
                    <motion.i
                      aria-hidden
                      className='absolute -inset-x-2 bottom-[0.08em] top-[0.42em] -z-10 origin-left -skew-x-6 bg-[#F7E64B]'
                      initial={{ scaleX: reduce ? 1 : 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.3 + i * 0.15,
                        duration: 0.5,
                        ease: 'easeOut',
                      }}
                    />
                  )}
                  <Wave text={line} />
                  {i === 0 && (
                    <svg
                      aria-hidden
                      viewBox='0 0 240 14'
                      preserveAspectRatio='none'
                      className='absolute -bottom-2 left-0 h-3 w-full'
                    >
                      <motion.path
                        d='M3 9 C 40 2, 80 13, 120 6 S 195 11, 237 4'
                        fill='none'
                        stroke='#FF3D8A'
                        strokeWidth='5'
                        strokeLinecap='round'
                        initial={{ pathLength: reduce ? 1 : 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: 0.5,
                          duration: 0.7,
                          ease: 'easeOut',
                        }}
                      />
                    </svg>
                  )}
                </span>
              </motion.span>
            ))}
          </h2>

          <p className='mt-8 max-w-xl text-base leading-relaxed text-[#14110F]/80 sm:text-lg'>
            I started on the frontend and keep pulling the thread: APIs,
            databases, and lately chatbots that talk to real data. Think of this
            page as a sketchbook, not a spec sheet. I fill it in as I learn.
          </p>

          {/* legend */}
          <div className='mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold'>
            <span className='comic text-sm tracking-wider'>HOW SURE AM I?</span>
            {([3, 2, 1] as Level[]).map((n) => (
              <span key={n} className='inline-flex items-center gap-1.5'>
                <LevelDots n={n} /> {LEVEL_LABEL[n]}
              </span>
            ))}
          </div>

          {/* ───────── comic strip ───────── */}
          <ul className='mt-12 grid gap-9 lg:grid-cols-3 lg:gap-7'>
            {PANELS.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.li key={p.id} {...rise(i)} className='list-none'>
                  <div
                    style={{ '--r': p.tilt } as CSSProperties}
                    className='group relative flex h-full rotate-[var(--r)] flex-col border-[3px] border-[#14110F] bg-white shadow-[6px_6px_0_#14110F] transition-[translate,rotate,box-shadow] duration-200 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[10px_10px_0_#14110F] motion-reduce:transition-none'
                  >
                    {/* sound-effect burst */}
                    <span
                      aria-hidden
                      className='pointer-events-none absolute -right-5 -top-8 z-10 w-20 scale-0 rotate-[-18deg] transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:scale-100 motion-reduce:hidden'
                    >
                      <Starburst color={p.color} />
                      <span className='comic absolute inset-0 grid place-items-center text-sm text-[#14110F]'>
                        {p.burst}
                      </span>
                    </span>

                    {/* panel header: icon + speech bubble */}
                    <div
                      className='relative flex items-center gap-4 overflow-hidden border-b-[3px] border-[#14110F] p-4'
                      style={{ background: p.color }}
                    >
                      {/* halftone corner */}
                      <span
                        aria-hidden
                        className='absolute inset-0'
                        style={{
                          backgroundImage:
                            'radial-gradient(rgba(20,17,15,.2) 1.4px, transparent 1.4px)',
                          backgroundSize: '9px 9px',
                          WebkitMaskImage:
                            'linear-gradient(135deg, transparent 50%, #000)',
                          maskImage:
                            'linear-gradient(135deg, transparent 50%, #000)',
                        }}
                      />
                      <span className='relative grid h-14 w-14 shrink-0 place-items-center border-[3px] border-[#14110F] bg-white shadow-[3px_3px_0_#14110F]'>
                        <Icon className='h-7 w-7' strokeWidth={2.3} />
                      </span>
                      <p className='relative border-[3px] border-[#14110F] bg-white px-3 py-2 font-display text-lg leading-tight'>
                        <i className='absolute -left-2 top-4 h-3 w-3 rotate-45 border-b-[3px] border-l-[3px] border-[#14110F] bg-white' />
                        {p.title}
                      </p>
                    </div>

                    {/* comic caption box */}
                    <p className='comic -mt-px w-fit border-[3px] border-t-0 border-[#14110F] bg-[#F7E64B] px-2 text-xs tracking-widest'>
                      {p.caption}
                    </p>

                    <div className='flex flex-1 flex-col p-4 pt-3'>
                      <ul className='space-y-3'>
                        {p.points.map((t) => (
                          <li
                            key={t}
                            className='flex gap-3 text-[15px] leading-relaxed'
                          >
                            <span
                              className='mt-1 grid h-5 w-5 shrink-0 place-items-center border-2 border-[#14110F]'
                              style={{ background: p.color }}
                            >
                              <Check className='h-3 w-3' strokeWidth={4} />
                            </span>
                            {t}
                          </li>
                        ))}
                      </ul>

                      <ul className='mt-auto flex flex-wrap gap-2 pt-5'>
                        {p.stack.map((s) => (
                          <li
                            key={s.name}
                            className='flex items-center gap-1.5 border-2 border-[#14110F] bg-[#F3ECDC] px-2 py-1 text-xs font-bold shadow-[2px_2px_0_#14110F]'
                          >
                            {s.name}
                            <LevelDots n={s.level} />
                            <span className='sr-only'>
                              ({LEVEL_LABEL[s.level]})
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </ul>

          {/* ───────── margin notes ───────── */}
          <div className='mt-14 grid gap-9 md:grid-cols-[1fr_1.2fr] md:gap-8'>
            {/* sticky note */}
            <motion.div {...rise(0)}>
              <div className='relative -rotate-2 border-[3px] border-[#14110F] bg-[#F7E64B] p-5 shadow-[6px_6px_0_#14110F]'>
                <i
                  aria-hidden
                  className='absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-3 border-2 border-[#14110F]/30 bg-white/60'
                />
                <p className='comic text-lg tracking-wider'>
                  ON MY DESK RIGHT NOW
                </p>
                <ul className='mt-3 space-y-2 text-[15px] font-semibold'>
                  {NOW.map((n) => (
                    <li key={n} className='flex gap-2'>
                      <span aria-hidden>→</span>
                      {n}
                    </li>
                  ))}
                </ul>
                <p className='mt-4 text-xs font-medium text-[#14110F]/65'>
                  This list changes whenever I get curious.
                </p>
              </div>
            </motion.div>

            {/* house rules */}
            <motion.div {...rise(1)}>
              <div className='border-[3px] border-[#14110F] bg-white p-5 shadow-[6px_6px_0_#10938C]'>
                <p className='comic text-lg tracking-wider'>HOUSE RULES</p>
                <ul className='mt-3 space-y-2.5'>
                  {RULES.map((r) => (
                    <li
                      key={r}
                      className='flex gap-3 text-[15px] leading-relaxed'
                    >
                      <span
                        aria-hidden
                        className='mt-1 grid h-5 w-5 shrink-0 place-items-center border-2 border-[#14110F] bg-[#F3ECDC]'
                      >
                        <Check className='h-3 w-3' strokeWidth={4} />
                      </span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
