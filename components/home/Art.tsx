import type { CSSProperties } from 'react'
export function Starburst({ fill = '#FF4F91', n = 14, className, style, children }: { fill?: string; n?: number; className?: string; style?: CSSProperties; children?: React.ReactNode }) {
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 36 + (i % 4) * 2 : 49
    return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`
  }).join(' ')
  return (
    <div className={`relative grid place-items-center ${className ?? ''}`} style={style}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <polygon points={pts} fill={fill} stroke="#171717" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <span className="comic relative text-center leading-none">{children}</span>
    </div>
  )
}
export function Cursor({ className }: { className?: string }) {
  return <svg viewBox="0 0 40 50" className={className} aria-hidden><path d="M4 3l30 24-13 2 8 17-7 3-8-17-10 9z" fill="#fff" stroke="#171717" strokeWidth="3" strokeLinejoin="round" /></svg>
}
export function BrowserWin({ className, label = '</>' }: { className?: string; label?: string }) {
  return (
    <div className={`box overflow-hidden ${className ?? ''}`} aria-hidden>
      <div className="flex gap-1 border-b-[3px] border-[#171717] bg-[#F7E64B] p-1.5">{['#FF6338', '#fff', '#3155FF'].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-full border-2 border-[#171717]" style={{ background: c }} />)}</div>
      <div className="comic p-3 text-2xl text-[#3155FF]">{label}</div>
    </div>
  )
}
export function Sticker({ children, bg, className, style }: { children: React.ReactNode; bg: string; className?: string; style?: CSSProperties }) {
  return <span className={`comic inline-block border-[3px] border-[#171717] px-3 py-1 text-2xl shadow-[4px_4px_0_#171717] ${className ?? ''}`} style={{ background: bg, ...style }}>{children}</span>
}
export function KTitle({ text, className }: { text: string; className?: string }) {
  return <span className={`ktitle ${className ?? ''}`} aria-label={text}>{[...text].map((c, i) => <span key={i} aria-hidden style={{ '--i': i } as CSSProperties}>{c === ' ' ? '\u00A0' : c}</span>)}</span>
}
export function Marquee({ items, bg = '#3155FF', fg = '#fff', className }: { items: string[]; bg?: string; fg?: string; className?: string }) {
  const row = items.map((t, i) => <span key={i} className="comic flex items-center gap-6 px-3 text-3xl">{t}<span aria-hidden>✦</span></span>)
  return <div className={`overflow-hidden border-y-[3px] border-[#171717] py-2 ${className ?? ''}`} style={{ background: bg, color: fg }} aria-hidden><div className="march">{row}{row}</div></div>
}
