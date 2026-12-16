'use client'

import { SKILLS } from '@/lib/data/skills-table'
import { useState } from 'react'

export default function Skills() {
  const [active, setActive] = useState(0)

  const skill = SKILLS[active]

  return (
    <section className='relative overflow-hidden border-y-[3px] border-[#171717] bg-[#171717] py-24 text-[#F6F0E6]'>
      {/* Background texture */}
      <div
        aria-hidden='true'
        className='halftone pointer-events-none absolute inset-0 opacity-[0.08]'
      />

      <div className='relative mx-auto max-w-7xl px-5'>
        {/* Section heading */}
        <div className='max-w-4xl'>
          <p className='mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[#FF6338]'>
            02 / Technical Expertise
          </p>

          <h2 className='display text-[clamp(2.6rem,7vw,6rem)] leading-[0.95]'>
            More than
            <br />
            <span className='text-[#F7E64B]'>a tech stack.</span>
          </h2>

          <p className='mt-7 max-w-2xl text-lg leading-relaxed text-[#F6F0E6]/75'>
            A combination of engineering fundamentals, practical technologies
            and problem-solving skills I use to design, build and improve
            software products.
          </p>
        </div>

        {/* Skills dashboard */}
        <div className='mt-16 grid gap-10 lg:grid-cols-[19rem_1fr]'>
          {/* Category navigation */}
          <div>
            <p className='mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#F6F0E6]/50'>
              Engineering disciplines
            </p>

            <div
              role='tablist'
              aria-label='Engineering disciplines'
              aria-orientation='vertical'
              className='flex flex-wrap gap-3 lg:flex-col'
            >
              {SKILLS.map((item, index) => {
                const selected = active === index

                return (
                  <button
                    key={item.k}
                    id={`skill-tab-${index}`}
                    type='button'
                    role='tab'
                    aria-selected={selected}
                    aria-controls={`skill-panel-${index}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => {
                      if (
                        event.key === 'ArrowDown' ||
                        event.key === 'ArrowRight'
                      ) {
                        event.preventDefault()
                        setActive((current) => (current + 1) % SKILLS.length)
                        document
                          .getElementById(
                            `skill-tab-${(active + 1) % SKILLS.length}`,
                          )
                          ?.focus()
                      }

                      if (
                        event.key === 'ArrowUp' ||
                        event.key === 'ArrowLeft'
                      ) {
                        event.preventDefault()
                        const next =
                          (active - 1 + SKILLS.length) % SKILLS.length

                        setActive(next)

                        document.getElementById(`skill-tab-${next}`)?.focus()
                      }
                    }}
                    className={`
                      comic border-[3px] border-[#F6F0E6]
                      px-4 py-3 text-left text-xl
                      transition-all duration-200
                      focus-visible:outline focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-[#F7E64B]
                      ${
                        selected
                          ? 'translate-x-2 shadow-[-6px_6px_0_#F6F0E6]'
                          : 'hover:translate-x-1'
                      }
                    `}
                    style={
                      selected
                        ? {
                            background: item.c,
                            color: item.c === '#F7E64B' ? '#171717' : '#fff',
                          }
                        : {}
                    }
                  >
                    <span className='flex items-center justify-between gap-4'>
                      {item.k}
                      {selected && <span>↗</span>}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active discipline */}
          <div
            id={`skill-panel-${active}`}
            role='tabpanel'
            aria-labelledby={`skill-tab-${active}`}
            tabIndex={0}
            className='relative min-h-[26rem] border-[3px] border-[#F6F0E6] bg-[#222222] p-6 sm:p-10'
            style={{
              boxShadow: `10px 10px 0 ${skill.c}`,
            }}
          >
            {/* Panel metadata */}
            <div className='flex items-center justify-between gap-4'>
              <span className='text-xs font-bold uppercase tracking-[0.2em] text-[#F6F0E6]/50'>
                Technical capabilities
              </span>

              <span
                className='border-2 border-current px-3 py-1 text-xs font-black'
                style={{ color: skill.c }}
              >
                0{active + 1} / 0{SKILLS.length}
              </span>
            </div>

            {/* Category title */}
            <h3
              className='display mt-8 text-4xl sm:text-5xl'
              style={{ color: skill.c }}
            >
              {skill.k}
            </h3>

            {/* Description */}
            <p className='mt-5 max-w-2xl text-base leading-relaxed text-[#F6F0E6]/80 sm:text-lg'>
              {skill.note}
            </p>

            {/* Technology list */}
            <div className='mt-10'>
              <p className='mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#F6F0E6]/50'>
                Technologies & tools
              </p>

              <ul className='flex flex-wrap gap-3'>
                {skill.items.map((item, index) => (
                  <li
                    key={`${skill.k}-${item}`}
                    className='
                      comic border-[3px] border-[#171717]
                      bg-[#F6F0E6] px-4 py-2
                      text-lg font-bold text-[#171717]
                      transition-all duration-200
                      hover:-translate-y-1 hover:-rotate-2
                      hover:bg-[#F7E64B]
                    '
                    style={{
                      rotate: `${((index * 7) % 5) - 2}deg`,
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom note */}
            <div className='mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#F6F0E6]/20 pt-5'>
              <p className='text-sm text-[#F6F0E6]/60'>
                Focused on practical engineering and continuous learning.
              </p>

              <span
                className='text-sm font-black uppercase'
                style={{ color: skill.c }}
              >
                Build with purpose. ↗
              </span>
            </div>
          </div>
        </div>

        {/* Bottom engineering statement */}
        <div className='mt-20 flex flex-col gap-5 border-t-[3px] border-[#F6F0E6]/20 pt-8 md:flex-row md:items-center md:justify-between'>
          <p className='display text-2xl sm:text-3xl'>
            Understand the problem.
            <span className='text-[#F7E64B]'> Engineer the solution.</span>
          </p>

          <span className='text-xs font-bold uppercase tracking-[0.2em] text-[#F6F0E6]/50'>
            SOFTWARE ENGINEERING / 2026
          </span>
        </div>
      </div>
    </section>
  )
}
