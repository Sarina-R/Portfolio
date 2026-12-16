import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { ContactChannels } from '@/components/contact/contact-channels'
import { ContactForm } from '@/components/contact/contact-form'
import { SectionEyebrow } from '@/components/ui/section-eyebrow'

export const metadata: Metadata = {
  title: 'Contact — Sarina Rezanezhad',
  description:
    'Got a project, a role, or an idea? Send me a message, it lands straight in my inbox.',
}

const LETTERING: CSSProperties = {
  color: '#F3ECDC',
  WebkitTextStroke: 'clamp(2px, 0.45vw, 4px) #14110F',
  paintOrder: 'stroke fill',
  textShadow: '0.06em 0.06em 0 #14110F',
}

export default function ContactPage() {
  return (
    <section
      className='relative isolate overflow-x-clip border-b-[6px] border-ink px-6 pb-24 pt-20 sm:px-10 sm:pt-28'
      style={{
        backgroundColor: '#FF3D8A',
        backgroundImage:
          'radial-gradient(rgba(243,236,220,.28) 1.5px, transparent 1.5px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* art: one slow-spinning burst peeking from behind the form, one quarter-disc */}
      <div
        aria-hidden
        className='pointer-events-none absolute -right-10 top-10 -z-10 w-44 rotate-12 sm:right-[6%] sm:w-56'
      >
        <svg
          viewBox='0 0 100 100'
          className='animate-[spin_40s_linear_infinite] motion-reduce:animate-none'
        >
          <path
            d='M50 0 L61 34 L94 13 L74 43 L100 50 L72 59 L94 88 L61 69 L50 100 L39 69 L6 88 L27 59 L0 50 L27 41 L6 12 L39 33 Z'
            fill='#F7E64B'
            stroke='#14110F'
            strokeWidth='2.5'
            strokeLinejoin='round'
          />
        </svg>
        <span className='comic absolute inset-0 grid place-items-center text-4xl text-ink sm:text-5xl'>
          HI!
        </span>
      </div>
      <span
        aria-hidden
        className='pointer-events-none absolute -bottom-28 -left-28 -z-10 h-64 w-64 rounded-full border-4 border-ink bg-teal'
      />

      <div className='mx-auto grid max-w-6xl gap-14 lg:grid-cols-[5fr_7fr] lg:gap-16'>
        {/* left: headline, bubble, info card */}
        <div>
          <SectionEyebrow label='contact' color='gold' rotate={-2} />

          <h1
            className='mt-6 font-display leading-[0.88] tracking-tight'
            style={{ fontSize: 'clamp(3.75rem, 10vw, 7.5rem)', ...LETTERING }}
          >
            <span className='block'>Say</span>
            <span className='block w-fit origin-left -rotate-2'>hello!</span>
          </h1>

          {/* speech bubble, tail pointing up at the headline */}
          <div className='relative mt-10 border-[3px] border-ink bg-[#F3ECDC] p-5 shadow-[5px_5px_0_#14110F]'>
            <i
              aria-hidden
              className='absolute -top-[11px] left-10 h-5 w-5 rotate-45 border-l-[3px] border-t-[3px] border-ink bg-[#F3ECDC]'
            />
            <p className='text-[15px] font-medium leading-relaxed text-ink'>
              Got a project, a role, or an idea you&apos;re curious about? Tell
              me what you&apos;re making. It lands straight in my inbox and I
              reply myself.
            </p>
          </div>

          <div className='mt-10'>
            <ContactChannels />
          </div>
        </div>

        {/* right: the letter */}
        <ContactForm />
      </div>
    </section>
  )
}
