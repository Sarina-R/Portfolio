'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { SectionEyebrow } from '@/components/ui/section-eyebrow'
import { EXPERIENCE, type ExperienceRole } from '@/lib/data/experience'

/* ---------- decorative bits ---------- */

function InkBlob({ color, className }: { color: string; className?: string }) {
  return (
    <svg viewBox='0 0 200 200' className={className} aria-hidden>
      <path
        fill={color}
        d='M46.9,-58.6C59.7,-49.9,68.6,-34.9,71.7,-19C74.8,-3,72.1,14,63.8,27.4C55.5,40.8,41.6,50.6,26.7,58.2C11.8,65.8,-4.1,71.2,-19.1,68.8C-34.1,66.4,-48.2,56.2,-58.1,42.7C-68,29.2,-73.7,12.4,-72.6,-3.9C-71.5,-20.2,-63.6,-36,-51.3,-45.1C-39,-54.2,-22.3,-56.6,-5.4,-58.7C11.5,-60.8,23,-67.3,46.9,-58.6Z'
        transform='translate(100 100)'
      />
    </svg>
  )
}

/** A single hand-jittered squiggle path, reused for underlines / dividers / the spine */
function Squiggle({
  d,
  className,
  progress,
}: {
  d: string
  className?: string
  progress?: any
}) {
  return (
    <svg
      viewBox='0 0 300 40'
      preserveAspectRatio='none'
      className={className}
      fill='none'
    >
      <motion.path
        d={d}
        stroke='currentColor'
        strokeWidth='3'
        strokeLinecap='round'
        style={progress ? { pathLength: progress } : undefined}
        initial={progress ? undefined : { pathLength: 0 }}
        whileInView={progress ? undefined : { pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
    </svg>
  )
}

const UNDERLINE_D =
  'M2 20 C 40 5, 70 32, 110 18 S 180 4, 220 20 S 280 30, 298 16'
const DIVIDER_D =
  'M2 20 C 30 10, 50 30, 80 18 C 110 6, 130 26, 160 16 C 190 6, 210 28, 240 18 C 260 10, 280 24, 298 14'

/* ---------- one timeline entry, owns its own scroll progress ---------- */

function TimelineEntry({
  role,
  index,
}: {
  role: ExperienceRole
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'start 30%'],
  })

  const reveal = useSpring(scrollYProgress, { stiffness: 120, damping: 20 })
  const y = useTransform(reveal, [0, 1], [40, 0])
  const opacity = useTransform(reveal, [0, 1], [0, 1])
  const drift = useTransform(
    scrollYProgress,
    [0, 1],
    [index % 2 === 0 ? -14 : 14, 0],
  )
  const flip = index % 2 === 1

  return (
    <div ref={ref} className='relative'>
      <div
        className={`grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-8 ${
          flip ? '' : ''
        }`}
      >
        {/* giant outlined year, sits behind everything */}
        <motion.span
          style={{ y: drift }}
          className={`pointer-events-none order-first select-none font-display text-[5rem] leading-none text-transparent sm:text-[7rem] ${
            flip ? 'sm:order-last sm:text-right' : 'sm:text-left'
          }`}
          //@ts-expect-error Error: Type 'string' is not assignable to type 'number | MotionValue<number> | undefined'.ts(2322)
          style={{
            WebkitTextStroke: '1.5px var(--ink, #1a1a1a)',
            opacity: 0.18,
          }}
        >
          {String(EXPERIENCE.length - index).padStart(2, '0')}
        </motion.span>

        {/* spine dot */}
        <div className='relative order-2 hidden h-full w-6 sm:block'>
          <span
            className='absolute left-1/2 top-2 h-4 w-4 -translate-x-1/2 rotate-45 border-[3px] border-ink'
            style={{ background: role.color }}
          />
        </div>

        {/* content */}
        <motion.div
          style={{ y, opacity }}
          className={`order-3 ${flip ? 'sm:order-2 sm:text-right' : ''}`}
        >
          <p className='font-mono text-xs font-bold tracking-wide text-ink/50'>
            {role.when}
          </p>

          <h3 className='relative mt-1 inline-block font-display text-2xl text-ink sm:text-3xl'>
            {role.role}
            <Squiggle
              d={UNDERLINE_D}
              className={`absolute -bottom-2 left-0 h-3 w-full text-ink/70 ${
                flip ? 'sm:left-auto sm:right-0' : ''
              }`}
              //@ts-expect-error Error: Type 'string' is not assignable to type 'number | MotionValue<number> | undefined'.ts(2322)
              style={{ color: role.color }}
            />
          </h3>

          <p className='mt-3 text-sm font-bold text-ink/70'>{role.org}</p>

          <ul
            className={`mt-4 space-y-2 ${flip ? 'sm:flex sm:flex-col sm:items-end' : ''}`}
          >
            {role.points.map((pt) => (
              <li
                key={pt}
                className={`flex max-w-md items-start gap-2 text-sm text-ink/80 ${
                  flip ? 'sm:flex-row-reverse sm:text-right' : ''
                }`}
              >
                <span
                  className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full'
                  style={{ background: role.color }}
                />
                {pt}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {index < EXPERIENCE.length - 1 && (
        <Squiggle
          d={DIVIDER_D}
          className='mx-auto mt-10 h-5 w-40 text-ink/25 sm:w-64'
        />
      )}
    </div>
  )
}

/* ---------- section ---------- */

export function CareerAtAGlance() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const spineDraw = useTransform(scrollYProgress, [0.05, 0.85], [0, 1])
  const blob1Y = useTransform(scrollYProgress, [0, 1], [-60, 80])
  const blob2Y = useTransform(scrollYProgress, [0, 1], [40, -100])
  const blob1Rotate = useTransform(scrollYProgress, [0, 1], [0, 35])

  return (
    <section
      ref={sectionRef}
      className='relative overflow-hidden border-b-[6px] border-ink bg-paper px-6 py-24 sm:px-10'
    >
      {/* background abstract ink */}
      <motion.div
        style={{ y: blob1Y, rotate: blob1Rotate }}
        className='pointer-events-none absolute -left-24 top-10 w-72 opacity-[0.12] mix-blend-multiply'
      >
        <InkBlob color='#FF3D8A' />
      </motion.div>
      <motion.div
        style={{ y: blob2Y }}
        className='pointer-events-none absolute -right-20 bottom-0 w-64 opacity-[0.1] mix-blend-multiply'
      >
        <InkBlob color='#10938C' />
      </motion.div>

      <div className='relative mx-auto max-w-4xl'>
        <SectionEyebrow label='career, briefly' color='purple' rotate={2} />

        <h2 className='relative mt-4 max-w-xl font-display text-3xl leading-tight text-ink sm:text-5xl'>
          A few chapters, scribbled down.
        </h2>

        {/* central drawn spine, visible sm+ */}
        <div className='pointer-events-none absolute left-1/2 top-40 hidden h-[calc(100%-10rem)] w-6 -translate-x-1/2 sm:block'>
          <svg
            viewBox='0 0 10 800'
            preserveAspectRatio='none'
            className='h-full w-full text-ink/20'
            fill='none'
          >
            <motion.path
              d='M5 0 C 15 60, -5 120, 5 180 S 15 300, 5 360 S -5 480, 5 540 S 15 660, 5 720 S -5 780, 5 800'
              stroke='currentColor'
              strokeWidth='3'
              strokeLinecap='round'
              style={{ pathLength: spineDraw }}
            />
          </svg>
        </div>

        <div className='relative mt-16 flex flex-col gap-16 sm:gap-8'>
          {EXPERIENCE.map((r, i) => (
            <TimelineEntry key={r.role + r.when} role={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
