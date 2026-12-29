'use client'

import { useEffect, useRef, useState } from 'react'

type RGB = [number, number, number]
type Tone = 'gold' | 'cream' | 'ember' | 'aqua'

const W = 440
const H = 224

const TONES: Record<Tone, RGB> = {
  gold: [244, 201, 93],
  cream: [244, 239, 228],
  ember: [255, 106, 69],
  aqua: [62, 230, 196],
}

const CARD_FILL_CALM: RGB = [8, 20, 17]
const CARD_FILL_CHAOS: RGB = [34, 18, 12]

type ShapeDef = {
  id: string
  label: string
  sub: string
  tone: Tone
  chaosTone: RGB
  calm: { x: number; y: number; w: number; h: number }
  chaos: { x: number; y: number; w: number; h: number; rot: number }
}

const SHAPES: ShapeDef[] = [
  {
    id: 'interface',
    label: 'INTERFACE',
    sub: 'Next.js · React',
    tone: 'gold',
    chaosTone: [255, 106, 69],
    calm: { x: 20, y: 14, w: 400, h: 44 },
    chaos: { x: 12, y: 44, w: 240, h: 42, rot: -13 },
  },
  {
    id: 'api',
    label: 'API & SERVICES',
    sub: 'Node.js · Python',
    tone: 'cream',
    chaosTone: [244, 201, 93],
    calm: { x: 56, y: 86, w: 328, h: 44 },
    chaos: { x: 164, y: 6, w: 248, h: 42, rot: 11 },
  },
  {
    id: 'ai',
    label: 'AI LAYER',
    sub: 'Retrieval · Evals',
    tone: 'ember',
    chaosTone: [255, 106, 69],
    calm: { x: 20, y: 158, w: 192, h: 48 },
    chaos: { x: 42, y: 112, w: 178, h: 44, rot: -8 },
  },
  {
    id: 'data',
    label: 'DATA & CLOUD',
    sub: 'PostgreSQL · K8s',
    tone: 'aqua',
    chaosTone: [244, 201, 93],
    calm: { x: 228, y: 158, w: 192, h: 48 },
    chaos: { x: 228, y: 170, w: 190, h: 42, rot: 14 },
  },
]

const CHAOS_CURVES = [
  [-20, 182, 110, 18, 302, 232, 460, 42],
  [26, -8, 196, 242, 252, -22, 422, 198],
  [4, 104, 148, 300, 322, -4, 452, 162],
  [58, 220, 262, 40, 300, 262, 470, 30],
  [140, -12, 48, 160, 396, 170, 300, 236],
]

const CHAOS_PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const a = (i * 137.508) % 360
  const r = 0.18 + ((i * 29) % 70) / 100
  return {
    x: W * (0.5 + Math.cos((a * Math.PI) / 180) * r * 0.48),
    y: H * (0.5 + Math.sin((a * Math.PI) / 180) * r * 0.45),
    r: 1 + (i % 3) * 0.55,
    phase: (i * 1.73) % (Math.PI * 2),
    warm: i % 2 === 0,
  }
})

const smooth = (t: number) => t * t * (3 - 2 * t)
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const lerpRgb = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(lerp(a[0], b[0], t)),
  Math.round(lerp(a[1], b[1], t)),
  Math.round(lerp(a[2], b[2], t)),
]
const rgba = (c: RGB, a: number) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

export default function ChaosCalmCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressRef = useRef(0)
  const targetRef = useRef(1)
  const draggingRef = useRef(false)
  const interactedRef = useRef(false)
  const rafRef = useRef<number | null>(null)
  const lastValueRef = useRef(0)
  const lastStatusRef = useRef<'hard' | 'resolving' | 'calm'>('hard')
  const fontsRef = useRef({ mono: 'ui-monospace, monospace', display: 'sans-serif' })

  const [value, setValue] = useState(0)
  const [status, setStatus] = useState<'hard' | 'resolving' | 'calm'>('hard')

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rootStyle = getComputedStyle(document.documentElement)
    fontsRef.current = {
      mono:
        rootStyle.getPropertyValue('--font-jetbrains-mono').trim() ||
        'ui-monospace, SFMono-Regular, monospace',
      display: rootStyle.getPropertyValue('--font-archivo').trim() || 'sans-serif',
    }

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let cssW = 0
    let cssH = 0

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      cssW = rect.width
      cssH = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(cssW * dpr))
      canvas.height = Math.max(1, Math.round(cssH * dpr))
    }

    const draw = (rawProgress: number, time: number) => {
      if (cssW === 0 || cssH === 0) return
      const p = clamp(rawProgress)
      const e = smooth(p)

      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform((cssW * dpr) / W, 0, 0, (cssH * dpr) / H, 0, 0)

      // Ambient glow shifts from ember to aqua
      const glow = lerpRgb([255, 106, 69], [62, 230, 196], e)
      const grad = ctx.createRadialGradient(W * 0.5, H * 0.48, 8, W * 0.5, H * 0.48, W * 0.62)
      grad.addColorStop(0, rgba(glow, 0.1))
      grad.addColorStop(1, rgba(glow, 0))
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, W, H)

      // Chaos scribbles fade out as it resolves
      const chaosAlpha = (1 - e) * (1 - e)
      if (chaosAlpha > 0.01) {
        ctx.lineWidth = 1.2
        CHAOS_CURVES.forEach((c, i) => {
          const wobble = Math.sin(time * 0.7 + i * 1.4) * 8
          ctx.beginPath()
          ctx.moveTo(c[0] + wobble, c[1] - wobble * 0.5)
          ctx.bezierCurveTo(
            c[2] + wobble,
            c[3] - wobble,
            c[4] - wobble,
            c[5] + wobble * 0.6,
            c[6],
            c[7] + wobble * 0.4
          )
          ctx.strokeStyle = rgba(i % 2 === 0 ? TONES.ember : TONES.gold, 0.3 * chaosAlpha)
          ctx.stroke()
        })

        CHAOS_PARTICLES.forEach((d) => {
          const ox = Math.cos(time * 0.55 + d.phase) * 5
          const oy = Math.sin(time * 0.5 + d.phase) * 5
          ctx.beginPath()
          ctx.arc(d.x + ox, d.y + oy, d.r, 0, Math.PI * 2)
          ctx.fillStyle = rgba(d.warm ? TONES.ember : TONES.gold, 0.55 * chaosAlpha)
          ctx.fill()
        })
      }

      // Calm connectors
      if (e > 0.05) {
        const lineColor = lerpRgb(TONES.gold, TONES.aqua, 0.55)
        ctx.save()
        ctx.strokeStyle = rgba(lineColor, 0.45 * e)
        ctx.lineWidth = 1.1
        ctx.beginPath()
        // Interface -> API
        ctx.moveTo(220, 58)
        ctx.lineTo(220, 86)
        // API -> split -> AI / Data
        ctx.moveTo(220, 130)
        ctx.lineTo(220, 144)
        ctx.lineTo(116, 144)
        ctx.lineTo(116, 158)
        ctx.moveTo(220, 144)
        ctx.lineTo(324, 144)
        ctx.lineTo(324, 158)
        ctx.stroke()

        // Junction dots
        ;[
          [220, 58],
          [220, 86],
          [220, 130],
          [220, 144],
          [116, 144],
          [116, 158],
          [324, 144],
          [324, 158],
        ].forEach(([x, y]) => {
          ctx.beginPath()
          ctx.arc(x, y, 2.1, 0, Math.PI * 2)
          ctx.fillStyle = rgba(lineColor, 0.8 * e)
          ctx.fill()
        })

        // Travelling pulse along the main spine
        const pulseT = (time * 0.35) % 1
        const py = lerp(58, 158, pulseT)
        const px = pulseT > 0.52 ? (pulseT < 0.8 ? 116 : 324) : 220
        ctx.beginPath()
        ctx.arc(px, py, 3, 0, Math.PI * 2)
        ctx.fillStyle = rgba(TONES.aqua, 0.85 * e)
        ctx.fill()
        ctx.restore()
      }

      // Shapes interpolate from chaotic scatter to calm stack
      const mono = fontsRef.current.mono
      const display = fontsRef.current.display
      SHAPES.forEach((s) => {
        const x = lerp(s.chaos.x, s.calm.x, e)
        const y = lerp(s.chaos.y, s.calm.y, e)
        const w = lerp(s.chaos.w, s.calm.w, e)
        const h = lerp(s.chaos.h, s.calm.h, e)
        const rot = ((s.chaos.rot * (1 - e)) * Math.PI) / 180
        const stroke = lerpRgb(s.chaosTone, TONES[s.tone], e)
        const fill = lerpRgb(CARD_FILL_CHAOS, CARD_FILL_CALM, e)
        const wobbleX = (1 - e) * Math.sin(time * 0.8 + s.chaos.rot) * 3
        const wobbleY = (1 - e) * Math.cos(time * 0.65 + s.chaos.rot) * 3

        ctx.save()
        ctx.translate(x + w / 2 + wobbleX, y + h / 2 + wobbleY)
        ctx.rotate(rot)
        ctx.translate(-w / 2, -h / 2)

        ctx.shadowColor = rgba(stroke, 0.22 * e)
        ctx.shadowBlur = 16 * e
        roundRect(ctx, 0, 0, w, h, 8)
        ctx.fillStyle = rgba(fill, 0.88)
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.strokeStyle = rgba(stroke, 0.45 + 0.35 * e)
        ctx.lineWidth = 1.05
        ctx.stroke()

        // small accent notch
        roundRect(ctx, 0, 0, 3, h, 1.5)
        ctx.fillStyle = rgba(stroke, 0.9)
        ctx.fill()

        ctx.fillStyle = rgba(stroke, 0.92)
        ctx.font = `500 8.5px ${mono}`
        ctx.textBaseline = 'alphabetic'
        ctx.fillText(s.label, 14, 17)

        ctx.fillStyle = rgba(TONES.cream, 0.7)
        ctx.font = `500 ${e > 0.5 ? 11 : 10.5}px ${display}`
        ctx.fillText(s.sub, 14, 33)

        ctx.restore()
      })
    }

    const classify = (p: number): 'hard' | 'resolving' | 'calm' =>
      p < 0.42 ? 'hard' : p < 0.88 ? 'resolving' : 'calm'

    const syncState = (p: number) => {
      const rounded = Math.round(clamp(p) * 100)
      if (rounded !== lastValueRef.current) {
        lastValueRef.current = rounded
        setValue(rounded)
      }
      const nextStatus = classify(p)
      if (nextStatus !== lastStatusRef.current) {
        lastStatusRef.current = nextStatus
        setStatus(nextStatus)
      }
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      draw(progressRef.current, performance.now() / 1000)
    })
    ro.observe(wrap)

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        draw(progressRef.current, performance.now() / 1000)
      })
    }

    if (reduce) {
      progressRef.current = 1
      targetRef.current = 1
      syncState(1)
      draw(1, 0)
      return () => ro.disconnect()
    }

    // Auto-resolve once on load, unless the visitor interacts first
    const autoTimer = window.setTimeout(() => {
      if (!interactedRef.current) targetRef.current = 1
    }, 480)

    const tick = (now: number) => {
      const time = now / 1000
      const target = targetRef.current
      const current = progressRef.current
      const next = current + (target - current) * 0.09
      progressRef.current = Math.abs(target - next) < 0.002 ? target : next
      syncState(progressRef.current)
      draw(progressRef.current, time)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      ro.disconnect()
      window.clearTimeout(autoTimer)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const setFromPointer = (clientX: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const p = clamp((clientX - rect.left) / rect.width)
    targetRef.current = p
    progressRef.current = p
  }

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    interactedRef.current = true
    draggingRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    setFromPointer(e.clientX)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return
    setFromPointer(e.clientX)
  }

  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = false
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const onSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    interactedRef.current = true
    const p = Number(e.target.value) / 100
    targetRef.current = p
    progressRef.current = p
    setValue(Math.round(p * 100))
  }

  const statusMeta = {
    hard: { label: 'Hard · unresolved', color: '#ff8f73' },
    resolving: { label: 'Resolving…', color: '#f4c95d' },
    calm: { label: 'Calm · production', color: '#3ee6c4' },
  }[status]

  return (
    <div className="w-full rounded-[22px] border border-[#f4efe4]/12 bg-[#050807]/65 p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-2 pb-2.5 pt-1">
        <span className="mono-label text-[9px] text-[#f4efe4]/40">
          System canvas / 01
        </span>
        <span
          className="mono-label flex items-center gap-2 text-[9px] transition-colors"
          style={{ color: statusMeta.color }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: statusMeta.color }}
          />
          {statusMeta.label}
        </span>
      </div>

      <div
        ref={wrapRef}
        className="relative aspect-[440/224] w-full overflow-hidden rounded-[14px] border border-[#f4efe4]/10"
        style={{
          backgroundColor: '#060d0b',
          backgroundImage: 'radial-gradient(rgba(244,239,228,0.075) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive system diagram that resolves from a chaotic hard state into a calm production architecture with interface, API, AI and data layers."
          className="block h-full w-full cursor-ew-resize touch-none select-none"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
      </div>

      <div className="flex items-center gap-3 px-2 pb-1.5 pt-3">
        <span className="mono-label text-[8.5px] text-[#ff8f73]">Hard</span>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={onSlider}
          aria-label="Resolve the system from hard problems to calm software"
          className="calm-range w-full cursor-pointer"
          style={{
            background: 'linear-gradient(90deg, #ff6a45 0%, #f4c95d 52%, #3ee6c4 100%)',
            WebkitAppearance: 'none',
            appearance: 'none',
          }}
        />
        <span className="mono-label text-[8.5px] text-[#3ee6c4]">Calm</span>
      </div>
    </div>
  )
}
