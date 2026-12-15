'use client'

// Glass extras — new liquid-glass components added in this fork (pubgswl2005-svg/liquid-glass).
// Built by composing the original engine's GlassCard / GlassButton, so the WebGL2
// refraction, spring physics and reduced-motion fallback all come from the kit itself.
//   GlassProgressRing  fill   — a ring of glass that fills to a value
//   GlassStepper       climb  — steps joined by a glass rail, done steps fill in
//   GlassRating        shine  — stars that light up under a glass cap
//   GlassAvatarGroup   gather — overlapping glass avatars with a +N droplet
//   GlassMusicPlayer   play   — cover, progress and transport in one glass body
//   GlassIsland        peek   — a notification island that expands when tapped
//   GlassTimer         count  — countdown with a filling glass bar
//   GlassChipGroup     pick   — multi-select glass chips
// MIT. Original kit © Bilal Abdullah Gürşen; extras added 2026-12-15.

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassButton } from './glass-button'
import { GlassCard } from './glass-card'

const spring = 'cubic-bezier(.34,1.45,.64,1)'

export function GlassProgressRing({ value = 0, size = 96, label, className = '' }:
  { value?: number; size?: number; label?: string; className?: string }) {
  const v = Math.max(0, Math.min(100, value))
  const r = (size - 12) / 2
  const c = 2 * Math.PI * r
  return (
    <GlassCard material="tinted" className={`inline-grid place-items-center rounded-full ${className}`}
      style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(100,116,139,.25)" strokeWidth="7" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#glassRingGrad)" strokeWidth="7"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)}
          style={{ transition: `stroke-dashoffset .7s ${spring}` }} />
        <defs><linearGradient id="glassRingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563eb" /><stop offset="55%" stopColor="#0ea5e9" /><stop offset="100%" stopColor="#14b8a6" />
        </linearGradient></defs>
      </svg>
      <div className="absolute text-center">
        <div className="text-lg font-black">{Math.round(v)}%</div>
        {label && <div className="text-[10px] opacity-60">{label}</div>}
      </div>
    </GlassCard>
  )
}

export function GlassStepper({ steps, current = 0, onStep, className = '' }:
  { steps: string[]; current?: number; onStep?: (i: number) => void; className?: string }) {
  return (
    <GlassCard material="tinted" className={`flex items-start rounded-[24px] p-4 ${className}`}>
      {steps.map((s, i) => (
        <div key={s} className="flex flex-1 items-start last:flex-none">
          <button type="button" onClick={() => onStep?.(i)} className="grid justify-items-center gap-1.5">
            <span className="grid h-9 w-9 place-items-center rounded-full text-sm font-black text-white shadow-lg"
              style={{
                background: i <= current ? 'linear-gradient(135deg,#2563eb,#0ea5e9,#14b8a6)' : 'rgba(148,163,184,.45)',
                transform: i === current ? 'scale(1.18)' : 'scale(1)',
                transition: `all .45s ${spring}`,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.65), 0 8px 18px rgba(14,165,233,.35)',
              }}>{i < current ? '✓' : i + 1}</span>
            <span className="max-w-16 text-center text-[11px] leading-3.5 opacity-80">{s}</span>
          </button>
          {i < steps.length - 1 && (
            <span className="mx-1.5 mt-4 h-1.5 flex-1 overflow-hidden rounded-full bg-slate-400/25">
              <span className="block h-full rounded-full" style={{
                width: i < current ? '100%' : '0%',
                background: 'linear-gradient(90deg,#2563eb,#14b8a6)',
                transition: `width .55s ${spring}`,
              }} />
            </span>
          )}
        </div>
      ))}
    </GlassCard>
  )
}

export function GlassRating({ value = 0, max = 5, onChange, className = '' }:
  { value?: number; max?: number; onChange?: (v: number) => void; className?: string }) {
  const [hover, setHover] = useState(0)
  const shown = hover || value
  return (
    <GlassCard material="tinted" className={`inline-flex gap-1 rounded-full px-3 py-2 ${className}`}>
      {Array.from({ length: max }, (_, i) => (
        <button key={i} type="button" aria-label={`${i + 1} 星`}
          onMouseEnter={() => setHover(i + 1)} onMouseLeave={() => setHover(0)}
          onClick={() => onChange?.(i + 1)}
          className="text-2xl leading-none"
          style={{
            color: i < shown ? '#f59e0b' : 'rgba(148,163,184,.5)',
            transform: i < shown ? 'scale(1.15)' : 'scale(1)',
            transition: `all .35s ${spring}`,
            textShadow: i < shown ? '0 2px 10px rgba(245,158,11,.55)' : 'none',
          }}>★</button>
      ))}
    </GlassCard>
  )
}

export function GlassAvatarGroup({ names, max = 4, className = '' }:
  { names: string[]; max?: number; className?: string }) {
  const shown = names.slice(0, max)
  const extra = names.length - shown.length
  const hues = [217, 199, 168, 24, 330, 262]
  return (
    <div className={`inline-flex items-center ${className}`}>
      {shown.map((n, i) => (
        <span key={n + i} title={n}
          className="grid h-10 w-10 place-items-center rounded-full text-sm font-black text-white ring-2 ring-white/80"
          style={{
            marginLeft: i ? -12 : 0, zIndex: shown.length - i,
            background: `linear-gradient(135deg,hsl(${hues[i % hues.length]} 90% 55%),hsl(${(hues[i % hues.length] + 45) % 360} 90% 45%))`,
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,.7), 0 6px 14px rgba(15,23,42,.22)',
          }}>{n.slice(0, 1)}</span>
      ))}
      {extra > 0 && (
        <span className="grid h-10 w-10 place-items-center rounded-full text-xs font-black ring-2 ring-white/80"
          style={{ marginLeft: -12, background: 'rgba(255,255,255,.65)', backdropFilter: 'blur(14px) saturate(160%)' }}>
          +{extra}
        </span>
      )}
    </div>
  )
}

export function GlassMusicPlayer({ title, artist, cover, className = '' }:
  { title: string; artist?: string; cover?: ReactNode; className?: string }) {
  const [playing, setPlaying] = useState(false)
  const [pos, setPos] = useState(32)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => setPos((p) => (p >= 100 ? 0 : p + 1)), 300)
    return () => window.clearInterval(timer.current)
  }, [playing])
  return (
    <GlassCard material="tinted" className={`rounded-[28px] p-4 ${className}`}
      style={{ background: 'linear-gradient(135deg,rgba(37,99,235,.28),rgba(255,255,255,.55) 48%,rgba(20,184,166,.3))' }}>
      <div className="flex items-center gap-3.5">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-[20px] text-2xl text-white shadow-xl"
          style={{
            background: 'linear-gradient(135deg,#2563eb,#9333ea,#ec4899)',
            transform: playing ? 'scale(1.05) rotate(-2deg)' : 'scale(1)',
            transition: `transform .5s ${spring}`,
          }}>{cover ?? '♪'}</div>
        <div className="min-w-0 flex-1">
          <div className="truncate font-black">{title}</div>
          <div className="truncate text-sm opacity-60">{artist}</div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-400/25"
            onClick={(e) => {
              const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
              setPos(Math.round(((e.clientX - r.left) / r.width) * 100))
            }}>
            <div className="h-full rounded-full" style={{
              width: `${pos}%`, background: 'linear-gradient(90deg,#2563eb,#0ea5e9,#14b8a6)',
              transition: 'width .3s linear',
            }} />
          </div>
        </div>
      </div>
      <div className="mt-3.5 flex items-center justify-center gap-2.5">
        <GlassButton size="sm" onClick={() => setPos(0)}>⏮</GlassButton>
        <GlassButton variant="solid" onClick={() => setPlaying(!playing)}>{playing ? '⏸ 暂停' : '▶ 播放'}</GlassButton>
        <GlassButton size="sm" onClick={() => setPos(100)}>⏭</GlassButton>
      </div>
    </GlassCard>
  )
}

export function GlassIsland({ title, detail, icon, className = '' }:
  { title: string; detail?: string; icon?: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <button type="button" onClick={() => setOpen(!open)}
      className={`block overflow-hidden rounded-full text-left text-white shadow-2xl ${className}`}
      style={{
        background: 'linear-gradient(120deg,rgba(15,23,42,.92),rgba(30,41,59,.88))',
        backdropFilter: 'blur(20px) saturate(160%)',
        width: open ? '100%' : '62%', margin: '0 auto',
        padding: open ? '14px 18px' : '10px 18px',
        transition: `all .55s ${spring}`,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.35), 0 16px 36px rgba(15,23,42,.4)',
      }}>
      <span className="flex items-center gap-2.5">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
          style={{ background: 'linear-gradient(135deg,#22c55e,#14b8a6)' }}>{icon ?? '●'}</span>
        <span className="min-w-0 flex-1 truncate text-sm font-bold">{title}</span>
        <span className="text-xs opacity-60">{open ? '收起' : '展开'}</span>
      </span>
      {open && detail && <span className="mt-2 block text-sm leading-5 opacity-85">{detail}</span>}
    </button>
  )
}

export function GlassTimer({ seconds = 60, label, className = '' }:
  { seconds?: number; label?: string; className?: string }) {
  const [left, setLeft] = useState(seconds)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running || left <= 0) return
    const t = window.setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000)
    return () => window.clearInterval(t)
  }, [running, left])
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  return (
    <GlassCard material="tinted" className={`rounded-[28px] p-5 text-center ${className}`}>
      {label && <div className="text-sm opacity-60">{label}</div>}
      <div className="text-5xl font-black tabular-nums">{mm}:{ss}</div>
      <div className="mx-auto mt-3.5 h-2.5 max-w-56 overflow-hidden rounded-full bg-slate-400/25">
        <div className="h-full rounded-full" style={{
          width: `${seconds ? (left / seconds) * 100 : 0}%`,
          background: 'linear-gradient(90deg,#f59e0b,#ec4899,#9333ea)',
          transition: 'width 1s linear',
        }} />
      </div>
      <div className="mt-4 flex justify-center gap-2.5">
        <GlassButton variant="solid" onClick={() => { if (left === 0) setLeft(seconds); setRunning(!running) }}>
          {running ? '暂停' : left === 0 ? '再来一次' : '开始'}
        </GlassButton>
        <GlassButton onClick={() => { setRunning(false); setLeft(seconds) }}>重置</GlassButton>
      </div>
    </GlassCard>
  )
}

export function GlassChipGroup({ options, value = [], onChange, className = '' }:
  { options: string[]; value?: string[]; onChange?: (v: string[]) => void; className?: string }) {
  const toggle = (o: string) =>
    onChange?.(value.includes(o) ? value.filter((v) => v !== o) : [...value, o])
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((o) => {
        const on = value.includes(o)
        return (
          <button key={o} type="button" aria-pressed={on} onClick={() => toggle(o)}
            className="rounded-full px-4 py-2.5 text-sm font-bold"
            style={{
              background: on ? 'linear-gradient(120deg,#2563eb,#0ea5e9,#14b8a6)' : 'rgba(255,255,255,.55)',
              color: on ? '#fff' : 'inherit',
              backdropFilter: 'blur(16px) saturate(170%)',
              boxShadow: on
                ? 'inset 0 1px 0 rgba(255,255,255,.6), 0 10px 22px rgba(14,165,233,.4)'
                : 'inset 0 1px 0 rgba(255,255,255,.8), 0 4px 12px rgba(15,23,42,.1)',
              transform: on ? 'scale(1.05)' : 'scale(1)',
              transition: `all .4s ${spring}`,
            }}>{on ? '✓ ' : ''}{o}</button>
        )
      })}
    </div>
  )
}
