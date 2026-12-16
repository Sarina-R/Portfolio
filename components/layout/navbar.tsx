'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { usePathname } from 'next/navigation'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { TransitionLink } from '@/components/layout/page-transition'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'Home', tone: '#F6B93E' },
  { href: '/about', label: 'About', tone: '#10938C' },
  { href: '/work', label: 'Work', tone: '#FF3D8A' },
  { href: '/contact', label: 'Contact', tone: '#F7E64B' },
]
// On desktop, Contact is the call-to-action button, not a tab.
const TABS = LINKS.slice(0, 3)

const isActive = (path: string, href: string) =>
  href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)

const BAR =
  'block h-[3px] w-5 bg-[#14110F] transition-[translate,rotate,opacity] duration-200'

export function Navbar() {
  const pathname = usePathname()
  const reduce = useReducedMotion() ?? false
  const burger = useRef<HTMLButtonElement>(null)

  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)

  // scroll: hide on the way down, show on the way up, shrink once scrolled
  const { scrollY, scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  })
  const progress = reduce ? scrollYProgress : smooth
  const clip = useTransform(progress, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 12)
    if (open || reduce) return
    if (y > prev && y > 160) setHidden(true)
    else if (y < prev) setHidden(false)
  })

  // close the menu after navigating
  useEffect(() => setOpen(false), [pathname])

  // while the mobile menu is open: lock scroll, Esc closes, resizing to desktop closes
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        burger.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  // clicking the page you're already on scrolls to top instead of replaying the wipe
  const samePage = (href: string) => (e: MouseEvent) => {
    if (href !== pathname) return
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const tabActive = TABS.find((l) => isActive(pathname, l.href))?.href ?? null
  const pillOn = hovered ?? tabActive
  const onContact = isActive(pathname, '/contact')

  return (
    <header
      onFocusCapture={() => setHidden(false)}
      className={cn(
        'sticky top-0 z-50 transition-transform duration-300 ease-out motion-reduce:transition-none',
        hidden && '-translate-y-full',
      )}
    >
      <div
        className='relative border-b-4 border-[#14110F] backdrop-blur'
        style={{ backgroundColor: 'rgba(243,236,220,.94)' }}
      >
        <div
          className={cn(
            'mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 transition-[padding] duration-300 sm:px-10',
            scrolled ? 'py-2.5' : 'py-4',
          )}
        >
          {/* logo + wordmark */}
          <TransitionLink
            href='/'
            aria-label='Sarina Rezanezhad, home'
            className='group flex items-center gap-3'
          >
            <span className='grid h-11 w-11 -rotate-3 place-items-center border-[3px] border-[#14110F] bg-[#FF3D8A] font-display text-lg text-[#F3ECDC] shadow-[3px_3px_0_#14110F] transition-transform duration-200 group-hover:rotate-3 group-hover:scale-105 motion-reduce:transition-none'>
              SR
            </span>
            <span className='hidden leading-none sm:block'>
              <span className='block font-display text-lg text-[#14110F]'>
                Sarina R.
              </span>
              <span className='mt-1 block font-mono text-[10px] font-bold uppercase tracking-widest text-[#14110F]/55'>
                Software engineer
              </span>
            </span>
          </TransitionLink>

          {/* desktop nav */}
          <nav aria-label='Main' className='hidden items-center md:flex'>
            <ul
              className='flex items-center gap-1'
              onMouseLeave={() => setHovered(null)}
            >
              {TABS.map((l) => {
                const active = isActive(pathname, l.href)
                return (
                  <li key={l.href}>
                    <TransitionLink
                      href={l.href}
                      aria-current={active ? 'page' : undefined}
                      className='relative isolate block px-4 py-2 text-sm font-black text-[#14110F] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#14110F]'
                    >
                      {pillOn === l.href && (
                        <motion.span
                          layoutId='nav-pill'
                          aria-hidden
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 32 }
                          }
                          className='absolute inset-0 -z-10 border-[3px] border-[#14110F] bg-[#F7E64B] shadow-[3px_3px_0_#14110F]'
                        />
                      )}
                      {l.label}
                      {active && (
                        <span
                          aria-hidden
                          className='absolute -bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border-2 border-[#14110F] bg-[#FF3D8A]'
                        />
                      )}
                    </TransitionLink>
                  </li>
                )
              })}
            </ul>

            <TransitionLink
              href='/contact'
              aria-current={onContact ? 'page' : undefined}
              className={cn(
                'group ml-5 inline-flex items-center gap-2 border-[3px] border-[#14110F] px-4 py-2 text-sm font-black text-[#14110F] shadow-[4px_4px_0_#14110F] transition-[translate,box-shadow,background-color] duration-150 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#14110F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#14110F] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#14110F] motion-reduce:transition-none',
                onContact ? 'bg-[#F7E64B]' : 'bg-[#FF3D8A]',
              )}
            >
              <MessageCircle
                size={16}
                strokeWidth={2.8}
                className='transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none'
              />
              Let&apos;s talk
            </TransitionLink>
          </nav>

          {/* mobile menu button */}
          <button
            ref={burger}
            type='button'
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls='mobile-menu'
            className='flex h-11 w-11 flex-col items-center justify-center gap-1 border-[3px] border-[#14110F] bg-[#F7E64B] shadow-[3px_3px_0_#14110F] transition-[translate,box-shadow] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#14110F] md:hidden'
          >
            <i className={cn(BAR, open && 'translate-y-[7px] rotate-45')} />
            <i className={cn(BAR, open && 'opacity-0')} />
            <i className={cn(BAR, open && '-translate-y-[7px] -rotate-45')} />
          </button>
        </div>

        {/* scroll progress: paints over the bottom border as you read */}
        <motion.div
          aria-hidden
          className='absolute inset-x-0 -bottom-1 h-1'
          style={{
            clipPath: clip,
            backgroundImage:
              'linear-gradient(90deg,#10938C,#F6B93E,#FF3D8A,#6E3FA6,#4169FF)',
          }}
        />
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key='scrim'
              type='button'
              aria-label='Close menu'
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className='absolute inset-x-0 top-full -z-10 h-dvh cursor-default bg-[#14110F]/55 md:hidden'
            />

            <motion.nav
              key='panel'
              id='mobile-menu'
              aria-label='Mobile'
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              className='absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b-4 border-[#14110F] px-6 pb-8 pt-6 md:hidden'
              style={{
                backgroundColor: '#F3ECDC',
                backgroundImage:
                  'radial-gradient(rgba(20,17,15,.1) 1.5px, transparent 1.5px)',
                backgroundSize: '20px 20px',
              }}
            >
              <ul className='space-y-4'>
                {LINKS.map((l, i) => {
                  const active = isActive(pathname, l.href)
                  return (
                    <motion.li
                      key={l.href}
                      initial={reduce ? false : { opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + i * 0.06,
                        type: 'spring',
                        stiffness: 260,
                        damping: 24,
                      }}
                    >
                      <TransitionLink
                        href={l.href}
                        aria-current={active ? 'page' : undefined}
                        className='group flex items-center gap-4 border-4 border-[#14110F] px-4 py-3 text-[#14110F] shadow-[5px_5px_0_#14110F] transition-[translate,box-shadow] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#14110F] motion-reduce:transition-none'
                      >
                        <span className='comic w-8 text-lg tracking-wider'>
                          0{i + 1}
                        </span>
                        <span className='font-display text-3xl leading-none'>
                          {l.label}
                        </span>
                        <span className='ml-auto flex items-center gap-3'>
                          {active && (
                            <span className='comic rotate-3 border-2 border-[#14110F] bg-[#F3ECDC] px-2 text-xs tracking-wider'>
                              YOU ARE HERE
                            </span>
                          )}
                          <ArrowUpRight
                            size={22}
                            strokeWidth={2.8}
                            className='transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                          />
                        </span>
                      </TransitionLink>
                    </motion.li>
                  )
                })}
              </ul>

              <a
                href={`mailto:${SITE.email}`}
                className='mt-6 block break-all font-mono text-xs font-bold uppercase tracking-widest text-[#14110F]/70 underline underline-offset-4'
              >
                Prefer email? {SITE.email}
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
