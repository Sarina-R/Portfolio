'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import Link from 'next/link'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { SectionEyebrow } from '@/components/ui/section-eyebrow'
import { EXPERIENCE, type ExperienceRole } from '@/lib/data/experience'

/* ────────────────────────────────────────────────────────────
   Config + derived data
   ──────────────────────────────────────────────────────────── */

const AUTHOR = 'Sarina'
const INK = '#171717'
const PAPER = '#F6F0E6'
const NAV_OFFSET = '4.5rem' // height of your fixed navbar (mobile progress bar sits below it)

const COLORS = [
  '#FF4F91',
  '#4169FF',
  '#FF6338',
  '#A78BFA',
  '#4ADE80',
  '#F7E64B',
]
const SFX = ['BAM!', 'ZAP!', 'POW!', 'WHOOSH!', 'SHIP IT!', 'KA-POW!']

type Mode = 'comic' | 'log'
type Chapter = ExperienceRole & { color: string; hash: string; sfx: string }

/** Deterministic fake commit hash, so every role gets a stable "sha". */
function hashOf(s: string) {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0
  return h.toString(16).padStart(8, '0').slice(0, 7)
}

function isLight(hex: string) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!m) return true
  const n = parseInt(m[1], 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return (r * 299 + g * 587 + b * 114) / 1000 > 150
}
const onColor = (hex: string) => (isLight(hex) ? INK : '#fff')
const tint = (c: string, pct = 26) =>
  `color-mix(in srgb, ${c} ${pct}%, ${PAPER})`
const pad = (n: number) => String(n).padStart(2, '0')

const CHAPTERS: Chapter[] = EXPERIENCE.map((r, i) => ({
  ...r,
  color: r.color || COLORS[i % COLORS.length],
  hash: hashOf(`${r.org}|${r.role}|${r.when}`),
  sfx: SFX[i % SFX.length],
}))

/* ────────────────────────────────────────────────────────────
   Small building blocks
   ──────────────────────────────────────────────────────────── */

function Caret() {
  return (
    <motion.span
      aria-hidden
      className='ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-[#F6F0E6]'
      animate={{ opacity: [1, 0] }}
      transition={{ repeat: Infinity, duration: 0.6, repeatType: 'reverse' }}
    />
  )
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className='border-2 border-[#171717] bg-white px-1.5 font-mono text-[11px] font-bold text-[#171717] shadow-[2px_2px_0_#171717]'>
      {children}
    </kbd>
  )
}

function ViewToggle({
  mode,
  onChange,
}: {
  mode: Mode
  onChange: (m: Mode) => void
}) {
  const options: { id: Mode; label: string }[] = [
    { id: 'comic', label: 'Comic' },
    { id: 'log', label: 'git log' },
  ]
  return (
    <div
      role='group'
      aria-label='Change how the career timeline is displayed'
      className='inline-flex border-[3px] border-[#171717] bg-white p-1 shadow-[4px_4px_0_#171717]'
    >
      {options.map((o) => {
        const on = mode === o.id
        return (
          <button
            key={o.id}
            type='button'
            aria-pressed={on}
            onClick={() => onChange(o.id)}
            className={`relative px-4 py-1.5 text-sm font-bold ${
              o.id === 'log' ? 'font-mono' : ''
            }`}
          >
            {on && (
              <motion.span
                layoutId='career-view-pill'
                className='absolute inset-0 bg-[#171717]'
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className={`relative ${on ? 'text-[#F7E64B]' : ''}`}>
              {o.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   Sticky HUD: giant chapter number + clickable git graph
   ──────────────────────────────────────────────────────────── */

function Hud({
  active,
  onJump,
}: {
  active: number
  onJump: (i: number) => void
}) {
  const ch = CHAPTERS[active]
  const last = Math.max(CHAPTERS.length - 1, 1)

  return (
    <div className='sticky top-24'>
      <div className='border-[3px] border-[#171717] bg-white p-6 shadow-[8px_8px_0_#171717]'>
        <p className='comic text-lg tracking-widest text-[#171717]/60'>
          CHAPTER
        </p>

        <div className='relative h-[9.5rem] overflow-hidden'>
          <AnimatePresence mode='popLayout' initial={false}>
            <motion.span
              key={active}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className='comic absolute left-0 top-0 text-[8.5rem] leading-[0.9]'
              style={{
                color: ch.color,
                WebkitTextStroke: `3px ${INK}`,
                textShadow: `6px 6px 0 ${INK}`,
              }}
            >
              {pad(active + 1)}
            </motion.span>
          </AnimatePresence>
        </div>

        <p className='mt-2 font-display text-xl leading-tight'>{ch.org}</p>
        <p className='mt-1 text-sm text-[#171717]/70'>{ch.role}</p>

        <nav aria-label='Career chapters' className='mt-7'>
          <ol className='relative'>
            <span
              aria-hidden
              className='absolute bottom-7 left-[12.5px] top-7 w-[3px] bg-[#171717]/15'
            />
            <motion.span
              aria-hidden
              className='absolute bottom-7 left-[12.5px] top-7 w-[3px] origin-top bg-[#171717]'
              animate={{ scaleY: active / last }}
              transition={{ type: 'spring', stiffness: 160, damping: 24 }}
            />
            {CHAPTERS.map((c, i) => (
              <li key={`${c.hash}-${i}`}>
                <button
                  type='button'
                  onClick={() => onJump(i)}
                  aria-current={i === active ? 'step' : undefined}
                  className='flex h-14 w-full items-center gap-4 text-left'
                >
                  <motion.span
                    className='relative z-10 h-7 w-7 shrink-0 rounded-full border-[3px] border-[#171717]'
                    animate={{
                      scale: i === active ? 1.25 : 1,
                      backgroundColor: i <= active ? c.color : '#ffffff',
                    }}
                  />
                  <span className='min-w-0'>
                    <span className='flex items-center gap-2 font-mono text-xs text-[#171717]/50'>
                      {c.hash}
                      {i === active && (
                        <span className='bg-[#171717] px-1.5 py-px text-[10px] font-bold text-[#F7E64B]'>
                          HEAD
                        </span>
                      )}
                    </span>
                    <span
                      className={`block truncate text-sm ${
                        i === active ? 'font-black' : 'font-semibold'
                      }`}
                    >
                      {c.org}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <p className='mt-5 flex items-center gap-2 text-xs text-[#171717]/60'>
          <Kbd>J</Kbd>
          <Kbd>K</Kbd>
          jump between chapters
        </p>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   3D tilt wrapper with cursor-following shine
   ──────────────────────────────────────────────────────────── */

function Tilt({
  children,
  active,
  reduce,
}: {
  children: ReactNode
  active: boolean
  reduce: boolean
}) {
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 180, damping: 18 })
  const sy = useSpring(py, { stiffness: 180, damping: 18 })
  const rotateY = useTransform(sx, [0, 1], [-5, 5])
  const rotateX = useTransform(sy, [0, 1], [4, -4])
  const shine = useTransform(
    [sx, sy] as MotionValue<number>[],
    (v: number[]) =>
      `radial-gradient(420px circle at ${v[0] * 100}% ${v[1] * 100}%, rgba(255,255,255,.55), transparent 50%)`,
  )

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      animate={{ scale: active ? 1 : 0.97, opacity: active ? 1 : 0.72 }}
      transition={{ type: 'spring', stiffness: 200, damping: 24 }}
      style={
        reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }
      }
      className='relative'
    >
      {children}
      {!reduce && (
        <motion.div
          aria-hidden
          style={{ background: shine }}
          className='pointer-events-none absolute inset-0 z-20 mix-blend-soft-light'
        />
      )}
    </motion.div>
  )
}

/* ────────────────────────────────────────────────────────────
   The two card "skins"
   ──────────────────────────────────────────────────────────── */

function ComicCard({ ch, index }: { ch: Chapter; index: number }) {
  const last = index === CHAPTERS.length - 1
  const fg = onColor(ch.color)

  return (
    <article className='relative border-[3px] border-[#171717] bg-white text-[#171717] shadow-[8px_8px_0_#171717]'>
      <header
        className='flex items-center justify-between gap-3 border-b-[3px] border-[#171717] px-5 py-2.5'
        style={{ background: ch.color, color: fg }}
      >
        <span className='comic text-xl tracking-widest'>
          ISSUE #{pad(index + 1)}
        </span>
        <span className='border-2 border-[#171717] bg-white px-2.5 py-0.5 text-xs font-black uppercase tracking-wide text-[#171717]'>
          {ch.when}
        </span>
      </header>

      <div className='p-6 sm:p-8'>
        <h3 className='font-display text-2xl leading-[1.05] sm:text-4xl'>
          {ch.role}
        </h3>
        <p
          className='mt-3 inline-block -rotate-1 border-2 border-[#171717] px-2.5 py-0.5 text-sm font-black'
          style={{ background: ch.color, color: fg }}
        >
          @ {ch.org}
        </p>

        <ol className='mt-7 space-y-4'>
          {ch.points.map((p, i) => (
            <motion.li
              key={p}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{
                delay: i * 0.07,
                type: 'spring',
                stiffness: 200,
                damping: 22,
              }}
              className='grid grid-cols-[auto_1fr] gap-3'
            >
              <span
                className='grid h-7 w-7 place-items-center border-2 border-[#171717] text-xs font-black'
                style={{ background: ch.color, color: fg }}
              >
                {i + 1}
              </span>
              <span className='pt-0.5 text-[15px] leading-relaxed text-[#171717]/80'>
                {p}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>

      <footer className='flex items-center justify-between border-t-2 border-dashed border-[#171717]/20 px-6 py-3 font-mono text-xs text-[#171717]/50 sm:px-8'>
        <span>#{ch.hash}</span>
        <span>
          {last ? 'TO BE CONTINUED…' : `NEXT: ISSUE #${pad(index + 2)} →`}
        </span>
      </footer>
    </article>
  )
}

function LogCard({ ch, active }: { ch: Chapter; active: boolean }) {
  return (
    <article
      className='relative border-[3px] border-[#171717] bg-[#171717] font-mono text-[13px] leading-relaxed text-[#F6F0E6]'
      style={{ boxShadow: `8px 8px 0 ${ch.color}` }}
    >
      <header className='flex items-center gap-2 border-b-2 border-white/15 px-4 py-2.5'>
        {['#FF6338', '#F7E64B', '#4ADE80'].map((c) => (
          <i
            key={c}
            className='h-3 w-3 rounded-full'
            style={{ background: c }}
          />
        ))}
        <span className='ml-2 truncate text-xs text-white/50'>
          ~/career — git show {ch.hash}
        </span>
      </header>

      <div className='space-y-5 p-5 sm:p-7'>
        <div>
          <p className='text-[#F7E64B]'>
            commit {ch.hash}
            {active && (
              <span className='ml-2 text-[#4ADE80]'>(HEAD → main)</span>
            )}
          </p>
          <p className='text-white/60'>Author: {AUTHOR}</p>
          <p className='text-white/60'>Date: {ch.when}</p>
        </div>

        <div className='pl-4'>
          <p
            className='text-base font-bold sm:text-lg'
            style={{ color: ch.color }}
          >
            {ch.role}
          </p>
          <p className='text-white/60'>@ {ch.org}</p>
        </div>

        <ul className='space-y-1.5'>
          {ch.points.map((p) => (
            <li
              key={p}
              className='grid grid-cols-[auto_1fr] gap-3 bg-[#4ADE80]/10 px-2 py-1.5'
            >
              <span className='text-[#4ADE80]'>+</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <p className='text-white/40'>
          {ch.points.length} insertions(+), 0 deletions(-)
        </p>
      </div>
    </article>
  )
}

/* ────────────────────────────────────────────────────────────
   One chapter = observer + tilt + skin + onomatopoeia sticker
   ──────────────────────────────────────────────────────────── */

function ChapterPanel({
  ch,
  index,
  active,
  mode,
  reduce,
  onActive,
}: {
  ch: Chapter
  index: number
  active: boolean
  mode: Mode
  reduce: boolean
  onActive: (i: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })

  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  return (
    <div ref={ref} id={`career-chapter-${index}`} className='scroll-mt-28'>
      <Tilt active={active} reduce={reduce}>
        <motion.span
          aria-hidden
          initial={false}
          animate={{
            scale: active ? 1 : 0.4,
            rotate: active ? 8 : -12,
            opacity: active ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 16 }}
          className='comic absolute -right-3 -top-6 z-30 border-[3px] border-[#171717] bg-[#F7E64B] px-3 py-1 text-2xl text-[#171717] shadow-[4px_4px_0_#171717]'
        >
          {mode === 'comic' ? ch.sfx : '✔ DEPLOYED'}
        </motion.span>

        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {mode === 'comic' ? (
            <ComicCard ch={ch} index={index} />
          ) : (
            <LogCard ch={ch} active={active} />
          )}
        </motion.div>
      </Tilt>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   Closing "terminal" with typewriter + CTA
   ──────────────────────────────────────────────────────────── */

const SCRIPT = [
  '$ git log --oneline | wc -l',
  `${CHAPTERS.length} chapters, and counting`,
  '$ npm run next-chapter',
  '▸ compiling something new…',
]

function Outro({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const full = SCRIPT.join('\n')
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView || reduce || n >= full.length) return
    const t = setTimeout(() => setN((v) => v + 1), 24)
    return () => clearTimeout(t)
  }, [inView, reduce, n, full.length])

  const done = reduce || n >= full.length
  const lines = (reduce ? full : full.slice(0, n)).split('\n')

  return (
    <div
      ref={ref}
      className='relative mt-24 border-[3px] border-[#171717] bg-[#171717] text-[#F6F0E6] shadow-[8px_8px_0_#FF4F91]'
    >
      <span className='comic absolute -right-3 -top-6 z-10 rotate-6 border-[3px] border-[#171717] bg-[#4ADE80] px-3 py-1 text-xl text-[#171717] shadow-[4px_4px_0_#171717]'>
        STILL BUILDING ↗
      </span>

      <div className='flex items-center gap-2 border-b-2 border-white/15 px-4 py-2.5'>
        {['#FF6338', '#F7E64B', '#4ADE80'].map((c) => (
          <i
            key={c}
            className='h-3 w-3 rounded-full'
            style={{ background: c }}
          />
        ))}
        <span className='ml-2 font-mono text-xs text-white/50'>
          ~/career — zsh
        </span>
      </div>

      <div className='grid gap-8 p-6 sm:p-10 md:grid-cols-[1.1fr_1fr] md:items-end'>
        <div className='min-h-[7.5rem] font-mono text-sm leading-7 sm:text-base'>
          {lines.map((l, i) => (
            <p
              key={i}
              className={i % 2 === 0 ? 'text-[#F7E64B]' : 'text-white/70'}
            >
              {l.startsWith('$') ? (
                <>
                  <span className='text-[#4ADE80]'>$</span>
                  {l.slice(1)}
                </>
              ) : (
                l
              )}
              {i === lines.length - 1 && <Caret />}
            </p>
          ))}
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: done ? 1 : 0, y: done ? 0 : 12 }}
          transition={{ duration: 0.4 }}
        >
          <p className='font-display text-3xl leading-tight sm:text-4xl'>
            Every project is another{' '}
            <span className='text-[#F7E64B]'>engineering lesson.</span>
          </p>
          <Link
            href='/contact'
            className='btn btn-a mt-6 !border-[#F6F0E6] !shadow-[6px_6px_0_#F6F0E6]'
            tabIndex={done ? 0 : -1}
          >
            Start the next chapter →
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   Section
   ──────────────────────────────────────────────────────────── */

export function CareerAtAGlance() {
  const reduceMotion = useReducedMotion() ?? false
  const sectionRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [mode, setMode] = useState<Mode>('comic')

  // reading progress through the list (drives the mobile bar)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 70%', 'end 70%'],
  })
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.3,
  })

  // giant outlined word drifting behind the heading
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const wordX = useTransform(sectionProgress, [0, 1], ['4%', '-40%'])

  const goTo = useCallback(
    (i: number) => {
      const n = Math.max(0, Math.min(CHAPTERS.length - 1, i))
      document.getElementById(`career-chapter-${n}`)?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'center',
      })
    },
    [reduceMotion],
  )

  // J / K keyboard navigation while the section is on screen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t?.closest('input, textarea, select, [contenteditable="true"]'))
        return
      const r = sectionRef.current?.getBoundingClientRect()
      if (
        !r ||
        r.top > window.innerHeight * 0.6 ||
        r.bottom < window.innerHeight * 0.4
      )
        return
      if (e.key === 'j') {
        e.preventDefault()
        goTo(active + 1)
      } else if (e.key === 'k') {
        e.preventDefault()
        goTo(active - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, goTo])

  if (!CHAPTERS.length) return null
  const current = CHAPTERS[Math.min(active, CHAPTERS.length - 1)]

  return (
    <section
      ref={sectionRef}
      // overflow-clip (not hidden) so the sticky HUD keeps working
      className='relative isolate overflow-x-clip border-b-[6px] border-[#171717] px-6 py-24 transition-colors duration-700 sm:px-10'
      style={{ backgroundColor: tint(current.color) }}
    >
      {/* backdrop: halftone + drifting outlined word */}
      <div
        aria-hidden
        className='halftone halftone-fade pointer-events-none absolute inset-0 -z-10 opacity-[0.12]'
      />
      <motion.div
        aria-hidden
        style={
          reduceMotion
            ? { WebkitTextStroke: `3px ${INK}`, color: 'transparent' }
            : { x: wordX, WebkitTextStroke: `3px ${INK}`, color: 'transparent' }
        }
        className='pointer-events-none absolute left-0 top-10 -z-10 select-none whitespace-nowrap font-display text-[18vw] leading-none opacity-[0.09]'
      >
        EXPERIENCE · CAREER · EXPERIENCE ·
      </motion.div>

      <div className='relative mx-auto max-w-6xl'>
        {/* header */}
        <SectionEyebrow
          label='professional experience'
          color='purple'
          rotate={2}
        />

        <div className='mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between'>
          <div>
            <h2 className='font-display text-4xl leading-[0.95] text-[#171717] sm:text-6xl'>
              My career,
              <br />
              commit by{' '}
              <span className='relative inline-block'>
                <span
                  aria-hidden
                  className='absolute inset-x-[-0.08em] bottom-[0.06em] -z-10 h-[0.42em] -skew-x-6 bg-[#FF4F91]'
                />
                commit.
              </span>
            </h2>
            <p className='mt-6 max-w-xl text-base leading-relaxed text-[#171717]/75 sm:text-lg'>
              Real products, hard technical problems and ideas taken all the way
              to production. Read it as a comic, or as a git history.
            </p>
          </div>

          <div className='flex flex-col items-start gap-2 md:items-end'>
            <ViewToggle mode={mode} onChange={setMode} />
            <p className='text-xs font-semibold text-[#171717]/60'>
              Same story, different lens.
            </p>
          </div>
        </div>

        {/* body: sticky HUD + chapters */}
        <div className='mt-16 grid gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14'>
          <aside className='hidden lg:block'>
            <Hud active={active} onJump={goTo} />
          </aside>

          <div ref={listRef} className='flex flex-col gap-14 lg:gap-24'>
            {/* mobile progress bar */}
            <div
              className='sticky z-30 flex items-center gap-3 border-[3px] border-[#171717] bg-white px-3 py-2 shadow-[4px_4px_0_#171717] lg:hidden'
              style={{ top: NAV_OFFSET }}
            >
              <span className='comic text-lg tracking-wider'>
                {pad(active + 1)}/{pad(CHAPTERS.length)}
              </span>
              <div className='relative h-2.5 flex-1 overflow-hidden border-2 border-[#171717] bg-white'>
                <motion.div
                  className='absolute inset-0 origin-left'
                  style={{ scaleX: progress, background: current.color }}
                />
              </div>
            </div>

            {CHAPTERS.map((ch, i) => (
              <ChapterPanel
                key={`${ch.hash}-${i}`}
                ch={ch}
                index={i}
                active={i === active}
                mode={mode}
                reduce={reduceMotion}
                onActive={setActive}
              />
            ))}
          </div>
        </div>

        <Outro reduce={reduceMotion} />
      </div>
    </section>
  )
}
