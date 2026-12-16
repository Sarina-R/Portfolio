'use client'
import { useRef } from 'react'
export default function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  return (
    <span ref={ref} className="inline-block transition-transform duration-200 ease-out"
      onPointerMove={(e) => { const r = ref.current!.getBoundingClientRect(); ref.current!.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px,${(e.clientY - r.top - r.height / 2) * strength}px)` }}
      onPointerLeave={() => { ref.current!.style.transform = '' }}>{children}</span>
  )
}
