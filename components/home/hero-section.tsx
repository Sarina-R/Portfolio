'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, type CSSProperties } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Magnetic from './Magnetic'

const D = (n: number) => ({ '--d': n }) as CSSProperties

const LINES = [
  'Engineering beyond the interface.',
  'From frontend architecture to backend systems.',
  'Building software that solves real problems.',
  'Good engineering starts with good decisions.',
  'Exploring the intersection of software and AI.',
]

const STACK = [
  'React',
  'Next.js',
  'TypeScript',
  'Python',
  'Node.js',
  'REST APIs',
]

const SPECIALIZATIONS = [
  'Software Engineering',
  'Full-Stack Development',
  'AI-Powered Applications',
  'System Design',
]

const LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/Sarina-R',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/sarina-rezanezhad-3b5a80316/',
  },
  {
    label: 'Email',
    href: 'mailto:SarinaRezanezhadfard@gmail.com',
  },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [i, setI] = useState(0)

  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, -40])

  const move = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el) return

    const r = el.getBoundingClientRect()

    el.style.setProperty('--mx', String((e.clientX - r.left) / r.width - 0.5))

    el.style.setProperty('--my', String((e.clientY - r.top) / r.height - 0.5))
  }

  const MARK_COLORS = ['#10938C', '#F6B93E', '#FF3D8A', '#10938C']

  return (
    <section
      ref={ref}
      onPointerMove={move}
      className='relative isolate flex lg:h-[90svh] flex-col overflow-hidden bg-[#F6B93E]'
    >
      {/* Background texture */}
      <div
        className='halftone layer halftone-fade absolute -inset-10 -z-10 opacity-20'
        style={D(-12)}
      />

      <div className='mx-auto grid min-h-0 w-full max-w-6xl flex-1 items-center gap-10 bg-[#F6B93E] px-5 lg:grid-cols-[1.15fr_1fr]'>
        {/* LEFT: HERO CONTENT */}
        <div className='relative z-10'>
          {/* Availability */}
          <p className='mb-5 inline-flex items-center gap-2.5 text-sm font-semibold'>
            <span className='relative h-2.5 w-2.5 rounded-full bg-[#FF6338]'>
              <span
                className='absolute inset-0 animate-ping rounded-full bg-[#FF6338]'
                aria-hidden='true'
              />
            </span>
            Open to Software Engineering Opportunities
          </p>

          {/* Main identity */}
          <h1 className='font-display text-[clamp(2.5rem,min(7.2vw,9.5svh),5.5rem)] leading-[0.95] tracking-tight'>
            Sarina,
            <br />
            <span className='relative inline-block'>
              <span
                aria-hidden='true'
                className='absolute inset-x-[-0.06em] bottom-[0.06em] -z-10 h-[0.42em] -skew-x-6 bg-[#FF4F91]'
              />
              Software
            </span>
            <br />
            Engineer.
          </h1>

          {/* Specialization */}
          <div className='mt-5 flex flex-wrap items-center gap-2'>
            <span className='border-2 border-black bg-[#171717] px-3 py-1.5 text-sm font-bold text-white shadow-[3px_3px_0_#FF4F91]'>
              FULL-STACK DEVELOPMENT
            </span>

            <span className='border-2 border-black bg-[#4169FF] px-3 py-1.5 text-sm font-bold text-white shadow-[3px_3px_0_#171717]'>
              AI × SOFTWARE
            </span>
          </div>

          {/* Professional introduction */}
          <p className='mt-[clamp(1rem,3svh,1.75rem)] max-w-lg text-[clamp(1rem,2.2svh,1.2rem)] leading-relaxed'>
            I engineer production-ready digital products, working across
            frontend architecture, backend development, API integration and
            system design. I’m also exploring AI-powered applications to build
            smarter, more capable software.
          </p>

          {/* Engineering focus */}
          <div className='mt-6'>
            <p className='mb-3 text-xs font-black uppercase tracking-[0.16em]'>
              What I work with
            </p>

            <div className='flex flex-wrap gap-2'>
              {STACK.map((item) => (
                <span
                  key={item}
                  className='border border-black/70 bg-white/40 px-2.5 py-1 text-xs font-bold transition-all duration-200 hover:-translate-y-1 hover:bg-white'
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className='mt-[clamp(1.25rem,4svh,2.25rem)] flex flex-wrap items-center gap-x-6 gap-y-4'>
            <Magnetic>
              <Link
                href='#work'
                className='btn sm:text-[1.5rem] text-[1rem] btn-a'
              >
                Explore my work ↗
              </Link>
            </Magnetic>

            <Magnetic>
              <Link
                href='/contact'
                className='btn sm:text-[1.5rem] text-[1rem] btn-b'
              >
                Let's connect
              </Link>
            </Magnetic>
          </div>

          {/* Social links */}
          <ul className='mt-[clamp(1.25rem,4svh,2.25rem)] flex flex-wrap gap-5 text-sm font-semibold'>
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.label === 'Email' ? undefined : '_blank'}
                  rel={
                    link.label === 'Email' ? undefined : 'noopener noreferrer'
                  }
                  className='nav-u pb-1'
                >
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT: PORTRAIT PANEL */}
        <div className='relative mx-auto aspect-960/1050 h-[min(60svh,30rem)] '>
          <motion.div className='absolute inset-0' style={{ y }}>
            <div className='box relative h-full overflow-hidden bg-[#F7E64B]'>
              <div
                className='halftone layer halftone-fade absolute -inset-6 opacity-25'
                style={D(-10)}
              />

              <div className='layer relative h-full' style={D(12)}>
                <div className='tilt h-full' onPointerEnter={() => setI(1)}>
                  <Image
                    src='/sarina.jpeg'
                    alt='Sarina Rezanezhad'
                    width={960}
                    height={1050}
                    priority
                    sizes='30rem'
                    className='h-full w-full object-cover'
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive engineering bubble */}
          <button
            type='button'
            className='bubble text-[13px]! sm:text-base! layer absolute -left-4 md:-left-10 -top-5 z-10 max-w-30 md:max-w-45 text-left'
            style={D(20)}
            onClick={() => setI((n) => (n + 1) % LINES.length)}
            aria-live='polite'
            aria-label={`Engineering statement: ${LINES[i]}. Click to see another.`}
          >
            {LINES[i]}
          </button>

          {/* Decorative specialization sticker */}
          <div
            className='layer absolute -bottom-5 -right-7 z-20 rotate-[-8deg] border-2 border-black bg-[#FF6338] px-4 py-3 shadow-[5px_5px_0_#171717]'
            style={D(32)}
          >
            <p className='text-sm font-black uppercase'>
              Build.
              <br />
              Solve.
              <br />
              Engineer.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
