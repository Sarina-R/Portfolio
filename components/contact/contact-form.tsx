'use client'

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RotateCcw, Send } from 'lucide-react'
import { SITE } from '@/lib/site'

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
const MAX = 1500

const TOPICS = [
  { id: 'project', label: 'A project', on: 'peer-checked:bg-pink' },
  { id: 'role', label: 'A role', on: 'peer-checked:bg-teal' },
  { id: 'hello', label: 'Just hi', on: 'peer-checked:bg-[#F7E64B]' },
] as const

type TopicId = (typeof TOPICS)[number]['id']
type Field = 'name' | 'email' | 'message'
type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: Record<Field, string>) {
  const e: Partial<Record<Field, string>> = {}
  if (v.name.trim().length < 2) e.name = 'Tell me what to call you.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = "That email doesn't look right."
  if (v.message.trim().length < 10)
    e.message = 'A few more words, please (10+ characters).'
  return e
}

// text-base (16px) on purpose: smaller inputs make iOS Safari zoom in on focus
const INPUT =
  'w-full border-[3px] border-ink bg-white px-4 py-3 text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink/35 transition-[box-shadow,translate] duration-150 focus:-translate-x-0.5 focus:-translate-y-0.5 focus:shadow-[5px_5px_0_#10938C] focus:outline-none aria-[invalid=true]:shadow-[5px_5px_0_#FF3D8A] motion-reduce:transition-none'
const LABEL =
  'font-mono text-[11px] font-bold uppercase tracking-widest text-ink'

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null
  return (
    <p
      id={id}
      role='alert'
      className='mt-2 inline-block border-2 border-ink bg-pink px-2 py-0.5 text-xs font-bold text-ink'
    >
      ! {text}
    </p>
  )
}

export function ContactForm() {
  const reduce = useReducedMotion() ?? false
  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLHeadingElement>(null)

  const [values, setValues] = useState<Record<Field, string>>({
    name: '',
    email: '',
    message: '',
  })
  const [topic, setTopic] = useState<TopicId>('project')
  const [bot, setBot] = useState(false) // honeypot
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const errors = validate(values)
  const show = (f: Field) => (touched[f] || submitted ? errors[f] : undefined)

  const onChange =
    (f: Field) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [f]: e.target.value }))
  const onBlur = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }))

  const onMessageKey = (e: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      formRef.current?.requestSubmit()
    }
  }

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus()
  }, [status])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setSubmitted(true)

    const first = (['name', 'email', 'message'] as Field[]).find(
      (f) => errors[f],
    )
    if (first) {
      ;(
        formRef.current?.elements.namedItem(first) as HTMLElement | null
      )?.focus()
      return
    }
    if (!ACCESS_KEY) {
      setErrorMsg("The form isn't connected to an inbox yet.")
      setStatus('error')
      return
    }

    setStatus('sending')
    setErrorMsg('')
    const ctrl = new AbortController()
    const timeout = window.setTimeout(() => ctrl.abort(), 15_000)
    const topicLabel = TOPICS.find((t) => t.id === topic)?.label ?? topic

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: ctrl.signal,
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio · ${topicLabel} · ${values.name.trim()}`,
          from_name: 'Portfolio contact form',
          name: values.name.trim(),
          email: values.email.trim(),
          topic: topicLabel,
          message: values.message.trim(),
          botcheck: bot,
        }),
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data?.success) {
        setStatus('sent')
      } else {
        setErrorMsg(data?.message ?? 'Something went wrong on the way.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Could not reach the mail server. Check your connection.')
      setStatus('error')
    } finally {
      window.clearTimeout(timeout)
    }
  }

  const reset = () => {
    setValues({ name: '', email: '', message: '' })
    setTopic('project')
    setTouched({})
    setSubmitted(false)
    setErrorMsg('')
    setStatus('idle')
  }

  const firstName = values.name.trim().split(/\s+/)[0]
  const sending = status === 'sending'
  // fallback so a failed send never loses the person's words
  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Hello from ${values.name.trim() || 'your website'}`,
  )}&body=${encodeURIComponent(values.message)}`

  return (
    <div className='relative z-10 border-4 border-ink bg-[#F3ECDC] shadow-[12px_12px_0_#14110F] transition-[translate,box-shadow] duration-200 focus-within:-translate-y-1 focus-within:shadow-[16px_16px_0_#14110F] motion-reduce:transition-none'>
      {/* letter header */}
      <div className='flex items-center justify-between bg-ink px-5 py-3 text-[#F3ECDC]'>
        <p className='comic text-lg tracking-widest'>NEW MESSAGE</p>
        <span aria-hidden className='flex gap-1.5'>
          {['bg-pink', 'bg-[#F7E64B]', 'bg-teal'].map((c) => (
            <i
              key={c}
              className={`h-3 w-3 rounded-full border-2 border-[#F3ECDC] ${c}`}
            />
          ))}
        </span>
      </div>

      <AnimatePresence mode='wait' initial={false}>
        {status === 'sent' ? (
          <motion.div
            key='sent'
            role='status'
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className='flex min-h-[30rem] flex-col items-center justify-center gap-5 p-8 text-center'
          >
            <motion.div
              initial={reduce ? false : { scale: 0, rotate: -35 }}
              animate={{ scale: 1, rotate: -8 }}
              transition={{ type: 'spring', stiffness: 260, damping: 12 }}
              className='relative w-44'
            >
              <svg viewBox='0 0 100 100' aria-hidden>
                <path
                  d='M50 0 L61 34 L94 13 L74 43 L100 50 L72 59 L94 88 L61 69 L50 100 L39 69 L6 88 L27 59 L0 50 L27 41 L6 12 L39 33 Z'
                  fill='#FF3D8A'
                  stroke='#14110F'
                  strokeWidth='3'
                  strokeLinejoin='round'
                />
              </svg>
              <span className='comic absolute inset-0 grid place-items-center text-3xl text-ink'>
                SENT!
              </span>
            </motion.div>

            <h2
              ref={sentRef}
              tabIndex={-1}
              className='font-display text-3xl text-ink outline-none'
            >
              Got it{firstName ? `, ${firstName}` : ''}.
            </h2>
            <p className='max-w-xs text-sm leading-relaxed text-ink/75'>
              I&apos;ll reply to{' '}
              <b className='break-all text-ink'>{values.email.trim()}</b>.
            </p>

            <button
              type='button'
              onClick={reset}
              className='inline-flex items-center gap-2 border-[3px] border-ink bg-white px-4 py-2 text-sm font-bold text-ink shadow-[4px_4px_0_#14110F] transition-transform hover:-translate-y-0.5'
            >
              <RotateCcw size={16} strokeWidth={2.6} /> Write another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key='form'
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className='space-y-6 p-6 sm:p-8'
          >
            {/* honeypot: invisible to people, tempting to bots */}
            <input
              type='checkbox'
              name='botcheck'
              checked={bot}
              onChange={(e) => setBot(e.target.checked)}
              className='hidden'
              tabIndex={-1}
              autoComplete='off'
              aria-hidden
            />

            <p className='border-b-[3px] border-dashed border-ink/25 pb-4 font-mono text-xs font-bold uppercase tracking-widest text-ink/55'>
              To: <span className='text-ink'>Sarina Rezanezhad</span>
            </p>

            <fieldset>
              <legend className={LABEL}>About</legend>
              <div className='mt-3 flex flex-wrap gap-3'>
                {TOPICS.map((t) => (
                  <label key={t.id} className='cursor-pointer'>
                    <input
                      type='radio'
                      name='topic'
                      value={t.id}
                      checked={topic === t.id}
                      onChange={() => setTopic(t.id)}
                      className='peer sr-only'
                    />
                    <span
                      className={`block select-none border-[3px] border-ink bg-white px-3.5 py-1.5 text-sm font-bold text-ink shadow-[3px_3px_0_#14110F] transition-[translate,box-shadow,background-color] duration-150 hover:-translate-y-0.5 peer-checked:translate-x-[2px] peer-checked:translate-y-[2px] peer-checked:shadow-[1px_1px_0_#14110F] peer-focus-visible:outline peer-focus-visible:outline-4 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink motion-reduce:transition-none ${t.on}`}
                    >
                      {t.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className='grid gap-6 sm:grid-cols-2'>
              <div>
                <label htmlFor='cf-name' className={LABEL}>
                  Name
                </label>
                <input
                  id='cf-name'
                  name='name'
                  type='text'
                  autoComplete='name'
                  value={values.name}
                  onChange={onChange('name')}
                  onBlur={onBlur('name')}
                  aria-invalid={!!show('name')}
                  aria-describedby={show('name') ? 'cf-name-err' : undefined}
                  placeholder='Ada Lovelace'
                  className={`${INPUT} mt-2`}
                />
                <FieldError id='cf-name-err' text={show('name')} />
              </div>

              <div>
                <label htmlFor='cf-email' className={LABEL}>
                  Email
                </label>
                <input
                  id='cf-email'
                  name='email'
                  type='email'
                  inputMode='email'
                  autoComplete='email'
                  value={values.email}
                  onChange={onChange('email')}
                  onBlur={onBlur('email')}
                  aria-invalid={!!show('email')}
                  aria-describedby={show('email') ? 'cf-email-err' : undefined}
                  placeholder='ada@example.com'
                  className={`${INPUT} mt-2`}
                />
                <FieldError id='cf-email-err' text={show('email')} />
              </div>
            </div>

            <div>
              <div className='flex items-end justify-between gap-3'>
                <label htmlFor='cf-message' className={LABEL}>
                  Message
                </label>
                <span className='font-mono text-[11px] font-bold tabular-nums text-ink/50'>
                  {values.message.length}/{MAX}
                </span>
              </div>
              <textarea
                id='cf-message'
                name='message'
                rows={6}
                maxLength={MAX}
                value={values.message}
                onChange={onChange('message')}
                onBlur={onBlur('message')}
                onKeyDown={onMessageKey}
                aria-invalid={!!show('message')}
                aria-describedby={
                  show('message') ? 'cf-message-err' : undefined
                }
                placeholder='What are you making, and how can I help?'
                className={`${INPUT} mt-2 resize-y`}
              />
              <FieldError id='cf-message-err' text={show('message')} />
            </div>

            {status === 'error' && (
              <motion.div
                role='alert'
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className='border-[3px] border-ink bg-[#F7E64B] p-3 text-sm text-ink shadow-[4px_4px_0_#14110F]'
              >
                <p className='comic tracking-widest'>OOPS!</p>
                <p className='mt-1 leading-relaxed'>
                  {errorMsg} Your message is still here, nothing was lost.
                </p>
                <a
                  href={mailtoHref}
                  className='mt-2 inline-block font-bold underline underline-offset-2'
                >
                  Send it from your email app instead →
                </a>
              </motion.div>
            )}

            <div className='flex flex-wrap items-center gap-x-6 gap-y-3 pt-1'>
              <button
                type='submit'
                disabled={sending}
                aria-busy={sending}
                className='group flex w-full items-center justify-center gap-3 border-[3px] border-ink bg-[#F7E64B] px-7 py-3.5 font-display text-lg text-ink shadow-[6px_6px_0_#14110F] transition-[translate,box-shadow] duration-150 hover:-translate-y-1 hover:shadow-[8px_8px_0_#14110F] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#14110F] disabled:cursor-wait disabled:opacity-80 sm:w-auto motion-reduce:transition-none'
              >
                {sending ? 'Whoosh…' : 'Send it'}
                {sending && !reduce ? (
                  <motion.span
                    aria-hidden
                    animate={{ x: [0, 28], y: [0, -12], opacity: [1, 0] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      ease: 'easeIn',
                    }}
                  >
                    <Send size={20} strokeWidth={2.6} />
                  </motion.span>
                ) : (
                  <Send
                    size={20}
                    strokeWidth={2.6}
                    className='transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1'
                  />
                )}
              </button>

              <p className='hidden font-mono text-[11px] font-bold uppercase tracking-widest text-ink/50 sm:block'>
                or press Ctrl/⌘ + Enter
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
