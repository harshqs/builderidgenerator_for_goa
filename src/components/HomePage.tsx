import { useEffect, useRef } from 'react'
import type { GeneratorMode } from '../App'
import './HomePage.css'

interface Props {
  onGenerate: (mode: GeneratorMode) => void
}

/* ── 3-D floating objects drawn on canvas ─────────────────── */
function useFloat3D(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let raf = 0
    let t = 0

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    /* objects config */
    const objs = [
      { x: 0.12, y: 0.18, size: 54, speed: 0.8,  phase: 0,    type: 'cube'    },
      { x: 0.88, y: 0.22, size: 44, speed: 1.1,  phase: 1.2,  type: 'sphere'  },
      { x: 0.05, y: 0.60, size: 38, speed: 0.7,  phase: 2.1,  type: 'pyramid' },
      { x: 0.92, y: 0.65, size: 42, speed: 0.9,  phase: 0.7,  type: 'ring'    },
      { x: 0.20, y: 0.82, size: 30, speed: 1.3,  phase: 3.0,  type: 'cube'    },
      { x: 0.78, y: 0.80, size: 35, speed: 1.0,  phase: 1.8,  type: 'sphere'  },
      { x: 0.50, y: 0.08, size: 28, speed: 1.4,  phase: 0.4,  type: 'ring'    },
      { x: 0.35, y: 0.90, size: 22, speed: 1.6,  phase: 2.5,  type: 'pyramid' },
      { x: 0.65, y: 0.92, size: 20, speed: 1.2,  phase: 1.0,  type: 'cube'    },
    ]

    /* ── cube (isometric-ish) ─── */
    function drawCube(
      ctx: CanvasRenderingContext2D,
      cx: number, cy: number,
      s: number, rot: number
    ) {
      const h = s * 0.58
      const cos = Math.cos(rot), sin = Math.sin(rot)
      // top face
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(cx,      cy - h)
      ctx.lineTo(cx + s*cos, cy - h + s*sin*0.5)
      ctx.lineTo(cx,      cy - h + s*sin)
      ctx.lineTo(cx - s*cos, cy - h + s*sin*0.5)
      ctx.closePath()
      ctx.fillStyle = 'rgba(245,200,0,0.22)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(245,200,0,0.7)'
      ctx.lineWidth = 1.5
      ctx.stroke()
      // left face
      ctx.beginPath()
      ctx.moveTo(cx - s*cos, cy - h + s*sin*0.5)
      ctx.lineTo(cx, cy - h + s*sin)
      ctx.lineTo(cx, cy + h*0.4)
      ctx.lineTo(cx - s*cos, cy + h*0.4 - s*sin*0.5)
      ctx.closePath()
      ctx.fillStyle = 'rgba(13,74,31,0.5)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(245,200,0,0.5)'
      ctx.lineWidth = 1
      ctx.stroke()
      // right face
      ctx.beginPath()
      ctx.moveTo(cx, cy - h + s*sin)
      ctx.lineTo(cx + s*cos, cy - h + s*sin*0.5)
      ctx.lineTo(cx + s*cos, cy + h*0.4 - s*sin*0.5)
      ctx.lineTo(cx, cy + h*0.4)
      ctx.closePath()
      ctx.fillStyle = 'rgba(26,107,48,0.5)'
      ctx.fill()
      ctx.strokeStyle = 'rgba(245,200,0,0.4)'
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.restore()
    }

    /* ── sphere (shaded circle) ─── */
    function drawSphere(
      ctx: CanvasRenderingContext2D,
      cx: number, cy: number,
      r: number, pulse: number
    ) {
      ctx.save()
      const g = ctx.createRadialGradient(cx-r*0.3, cy-r*0.3, r*0.05, cx, cy, r)
      g.addColorStop(0,   'rgba(255,255,180,0.5)')
      g.addColorStop(0.4, 'rgba(233,30,140,0.25)')
      g.addColorStop(1,   'rgba(13,74,31,0.1)')
      ctx.beginPath()
      ctx.arc(cx, cy, r*(1+pulse*0.04), 0, Math.PI*2)
      ctx.fillStyle = g
      ctx.fill()
      ctx.strokeStyle = 'rgba(233,30,140,0.6)'
      ctx.lineWidth = 1.5
      ctx.stroke()
      // equator ring
      ctx.globalAlpha = 0.35
      ctx.strokeStyle = 'rgba(245,200,0,0.8)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(cx, cy, r, r*0.28, 0, 0, Math.PI*2)
      ctx.stroke()
      ctx.restore()
    }

    /* ── pyramid ─── */
    function drawPyramid(
      ctx: CanvasRenderingContext2D,
      cx: number, cy: number,
      s: number, rot: number
    ) {
      ctx.save()
      const top = { x: cx, y: cy - s*0.9 }
      const cos = Math.cos(rot), sin = Math.sin(rot)
      const pts = [
        { x: cx + s*cos*0.7,  y: cy + s*0.3 - s*sin*0.3 },
        { x: cx - s*cos*0.7,  y: cy + s*0.3 + s*sin*0.3 },
        { x: cx - s*0.4*sin,  y: cy + s*0.3 + s*cos*0.45 },
        { x: cx + s*0.4*sin,  y: cy + s*0.3 - s*cos*0.45 },
      ]
      const faceColors = [
        'rgba(245,200,0,0.3)',
        'rgba(233,30,140,0.25)',
        'rgba(245,200,0,0.18)',
        'rgba(233,30,140,0.18)',
      ]
      pts.forEach((p, i) => {
        ctx.beginPath()
        ctx.moveTo(top.x, top.y)
        ctx.lineTo(p.x, p.y)
        ctx.lineTo(pts[(i+1)%4].x, pts[(i+1)%4].y)
        ctx.closePath()
        ctx.fillStyle = faceColors[i]
        ctx.fill()
        ctx.strokeStyle = 'rgba(245,200,0,0.55)'
        ctx.lineWidth = 1.2
        ctx.stroke()
      })
      ctx.restore()
    }

    /* ── ring (torus-ish) ─── */
    function drawRing(
      ctx: CanvasRenderingContext2D,
      cx: number, cy: number,
      r: number, rot: number
    ) {
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(rot)
      // outer
      ctx.strokeStyle = 'rgba(245,200,0,0.7)'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.ellipse(0, 0, r, r*0.35, 0, 0, Math.PI*2)
      ctx.stroke()
      // inner
      ctx.strokeStyle = 'rgba(233,30,140,0.5)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.ellipse(0, 0, r*0.6, r*0.21, 0, 0, Math.PI*2)
      ctx.stroke()
      // crossing line
      ctx.strokeStyle = 'rgba(245,200,0,0.3)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(-r, 0); ctx.lineTo(r, 0)
      ctx.stroke()
      ctx.restore()
    }

    /* ── particles ── */
    const particles: {
      x: number; y: number; vx: number; vy: number; r: number; alpha: number
    }[] = Array.from({length: 40}, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random()-0.5)*0.0003,
      vy: (Math.random()-0.5)*0.0003,
      r: Math.random()*2+0.5,
      alpha: Math.random()*0.5+0.1,
    }))

    const draw = () => {
      const W = canvas.width, H = canvas.height
      ctx.clearRect(0,0,W,H)
      t += 0.008

      // particles
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x<0) p.x=1; if (p.x>1) p.x=0
        if (p.y<0) p.y=1; if (p.y>1) p.y=0
        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = Math.random()>0.5 ? '#f5c800' : '#e91e8c'
        ctx.beginPath()
        ctx.arc(p.x*W, p.y*H, p.r, 0, Math.PI*2)
        ctx.fill()
        ctx.restore()
      })

      // 3D objects
      objs.forEach(o => {
        const x   = o.x * W
        const bob = Math.sin(t * o.speed + o.phase) * 12
        const y   = o.y * H + bob
        const rot = t * o.speed * 0.4 + o.phase
        const pulse = Math.sin(t * o.speed + o.phase)

        ctx.save()
        ctx.globalAlpha = 0.82

        if (o.type === 'cube')    drawCube(ctx, x, y, o.size, rot)
        if (o.type === 'sphere')  drawSphere(ctx, x, y, o.size/2, pulse)
        if (o.type === 'pyramid') drawPyramid(ctx, x, y, o.size, rot)
        if (o.type === 'ring')    drawRing(ctx, x, y, o.size/1.2, rot)

        ctx.restore()
      })

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [canvasRef])
}

export default function HomePage({ onGenerate }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useFloat3D(canvasRef)

  return (
    <div className="home">
      {/* NAV */}
      <nav className="home-nav">
        <div className="nav-logo">
          <span className="nav-logo-time">2:47<span className="nav-logo-pm">PM</span></span>
          <span className="nav-logo-studio">STUDIO</span>
        </div>
        <div className="nav-right">
          <span className="nav-tag">#FrameInGoa</span>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        {/* 3D canvas layer */}
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

        {/* Radial glow behind title */}
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-eyebrow">GOA, INDIA &nbsp;·&nbsp; 28 – 31 OCT 2026</div>

          <h1 className="hero-title">
            <span className="hero-word hero-word--hacker">HACKER</span>
            <span className="hero-word hero-word--goa">
              <span className="hero-goa-badge">गोवा</span>
            </span>
            <span className="hero-word hero-word--house">HOUSE</span>
          </h1>

          <p className="hero-sub">Build in Paradise &nbsp;·&nbsp; Ship from the Beach</p>

          <a href="#generate" className="hero-cta">
            Generate Your Card
            <span className="hero-cta-arrow">↓</span>
          </a>
        </div>

        {/* Floating 3D badge cards */}
        <div className="hero-float-card hero-float-card--left" aria-hidden="true">
          <div className="float-card-inner">
            <div className="float-card-dot" />
            <span className="float-card-label">BUILDER ID</span>
            <div className="float-card-bar" />
            <div className="float-card-bar float-card-bar--short" />
          </div>
        </div>
        <div className="hero-float-card hero-float-card--right" aria-hidden="true">
          <div className="float-card-inner float-card-inner--pfp">
            <div className="float-card-circle" />
            <span className="float-card-label">PFP FRAME</span>
          </div>
        </div>
      </section>

      {/* BEACH ILLUSTRATION */}
      <div className="beach-scene" aria-hidden="true">
        <BeachSVG />
      </div>

      {/* GENERATOR SECTION */}
      <section className="gen-section" id="generate">
        <div className="gen-section-header">
          <span className="gen-label">TASK #1</span>
          <h2 className="gen-title">Frame / ID Card<br />Generator</h2>
          <p className="gen-desc">
            Upload your photo, fill a few quick fields, and get a shareable
            HH Goa 2026 graphic in seconds. No signup. No waiting.
          </p>
        </div>

        <div className="gen-cards">
          {/* ID CARD */}
          <button
            className="gen-card"
            onClick={() => onGenerate('id-card')}
            aria-label="Generate Builder ID Card"
          >
            <div className="gen-card-badge gen-card-badge--pink">FORMAT B</div>
            <div className="gen-card-icon">
              <IDCardPreview />
            </div>
            <h3 className="gen-card-title">Builder ID Card</h3>
            <p className="gen-card-desc">
              Photo + name + stack + builder class laid out as an event badge.
              Designed to be posted on X.
            </p>
            <ul className="gen-card-features">
              <li>✦ Auto-cropped photo</li>
              <li>✦ Generated builder title</li>
              <li>✦ Unique builder ID</li>
              <li>✦ 1-click download</li>
            </ul>
            <div className="gen-card-cta">
              GENERATE ID CARD
              <span className="gen-card-arrow">→</span>
            </div>
          </button>

          {/* PFP FRAME */}
          <button
            className="gen-card"
            onClick={() => onGenerate('pfp-frame')}
            aria-label="Generate PFP Frame"
          >
            <div className="gen-card-badge gen-card-badge--yellow">FORMAT A</div>
            <div className="gen-card-icon">
              <PFPPreview />
            </div>
            <h3 className="gen-card-title">PFP Frame</h3>
            <p className="gen-card-desc">
              Wrap your photo in an HH Goa frame, ready to use as your
              X profile picture during the event.
            </p>
            <ul className="gen-card-features">
              <li>✦ Circular crop ready</li>
              <li>✦ Branded border frame</li>
              <li>✦ Instant preview</li>
              <li>✦ 1-click download</li>
            </ul>
            <div className="gen-card-cta">
              GENERATE PFP FRAME
              <span className="gen-card-arrow">→</span>
            </div>
          </button>
        </div>

        {/* REQUIREMENTS STRIP */}
        <div className="reqs-strip">
          {[
            {icon:'⚡', text:'Seconds, not minutes'},
            {icon:'📸', text:'JPG · PNG · HEIC'},
            {icon:'📱', text:'Mobile-friendly'},
            {icon:'🐦', text:'1-click Share to X'},
            {icon:'🔒', text:'No signup required'},
          ].map(({icon,text}) => (
            <div className="req-item" key={text}>
              <span className="req-icon">{icon}</span>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-top">
          <span className="footer-hashtag">#FrameInGoa</span>
        </div>
        <p className="footer-copy">HH Goa 2026 · Goa, India · 28–31 Oct 2026 · by 2:47 PM Studio</p>
      </footer>
    </div>
  )
}

/* ── SVG previews ──────────────────────────────────────────── */
function IDCardPreview() {
  return (
    <svg width="110" height="148" viewBox="0 0 110 148" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Card shadow */}
      <rect x="4" y="6" width="106" height="144" rx="10" fill="rgba(0,0,0,0.3)"/>
      {/* Card body */}
      <rect width="106" height="144" rx="10" fill="#f5f0e0"/>
      {/* Header */}
      <rect width="106" height="38" rx="10" fill="#0d4a1f"/>
      <rect y="28" width="106" height="10" fill="#0d4a1f"/>
      {/* Header center badge */}
      <rect x="35" y="8" width="36" height="20" rx="5" fill="#e91e8c"/>
      <text x="53" y="19" textAnchor="middle" fill="white" fontSize="5.5" fontFamily="monospace" fontWeight="bold">HH GOA</text>
      <text x="53" y="26" textAnchor="middle" fill="white" fontSize="5" fontFamily="monospace" fontWeight="bold">2026</text>
      {/* Title */}
      <text x="53" y="52" textAnchor="middle" fill="#0d4a1f" fontSize="9" fontFamily="sans-serif" fontWeight="900">HACKER HOUSE</text>
      {/* Photo circle */}
      <circle cx="53" cy="85" r="28" fill="#e8e0cc" stroke="#f5c800" strokeWidth="2.5"/>
      <circle cx="53" cy="77" r="10" fill="#0d4a1f"/>
      <ellipse cx="53" cy="98" rx="17" ry="10" fill="#0d4a1f"/>
      {/* Name bar */}
      <rect x="12" y="119" width="82" height="12" rx="4" fill="#0d4a1f"/>
      <rect x="22" y="122" width="62" height="3" rx="1.5" fill="#f5c800"/>
      {/* Role pill */}
      <rect x="24" y="136" width="58" height="9" rx="4.5" fill="#f5c800"/>
      <rect x="34" y="138.5" width="38" height="3" rx="1.5" fill="#0d4a1f" opacity="0.6"/>
      {/* Hashtag */}
      <text x="53" y="148" textAnchor="middle" fill="#e91e8c" fontSize="5.5" fontFamily="monospace" fontWeight="bold">#FRAMEINGOA</text>
    </svg>
  )
}

function PFPPreview() {
  return (
    <svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer glow */}
      <circle cx="64" cy="64" r="62" fill="none" stroke="#f5c800" strokeWidth="1" strokeDasharray="5 3" opacity="0.45"/>
      {/* Frame rings */}
      <circle cx="64" cy="64" r="56" fill="#071a0d" stroke="#f5c800" strokeWidth="5"/>
      <circle cx="64" cy="64" r="50" fill="none" stroke="white" strokeWidth="1"/>
      <circle cx="64" cy="64" r="48" fill="none" stroke="#e91e8c" strokeWidth="3"/>
      {/* Photo area */}
      <circle cx="64" cy="64" r="44" fill="#2d8a45"/>
      {/* Silhouette */}
      <circle cx="64" cy="54" r="13" fill="#1a6b30"/>
      <ellipse cx="64" cy="80" rx="20" ry="13" fill="#1a6b30"/>
      {/* Top badge */}
      <rect x="22" y="4" width="84" height="22" rx="11" fill="#e91e8c"/>
      <text x="64" y="19" textAnchor="middle" fill="white" fontSize="8" fontFamily="monospace" fontWeight="bold">HH GOA 2026</text>
      {/* Bottom badge */}
      <rect x="14" y="102" width="100" height="22" rx="11" fill="#071a0d" stroke="#f5c800" strokeWidth="1.5"/>
      <text x="64" y="117" textAnchor="middle" fill="#f5c800" fontSize="8.5" fontFamily="monospace" fontWeight="bold">#FrameInGoa</text>
      {/* Corner palms */}
      <text x="10" y="30" fontSize="13">🌴</text>
      <text x="100" y="30" fontSize="13">🌴</text>
    </svg>
  )
}

function BeachSVG() {
  return (
    <svg viewBox="0 0 1440 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="beach-svg">
      <rect width="1440" height="280" fill="#0d4a1f"/>
      {/* Sun */}
      <circle cx="720" cy="130" r="65" fill="#f5c800"/>
      {/* Rays */}
      {Array.from({length:12},(_,i)=>{
        const a=(i/12)*Math.PI*2
        return <line key={i}
          x1={720+Math.cos(a)*74} y1={130+Math.sin(a)*74}
          x2={720+Math.cos(a)*96} y2={130+Math.sin(a)*96}
          stroke="#f5c800" strokeWidth="3" opacity="0.65"
        />
      })}
      {/* Water */}
      <path d="M0 200 Q180 185 360 200 Q540 215 720 200 Q900 185 1080 200 Q1260 215 1440 200 L1440 280 L0 280 Z" fill="#1a6b30"/>
      <path d="M0 225 Q180 210 360 225 Q540 240 720 225 Q900 210 1080 225 Q1260 240 1440 225 L1440 280 L0 280 Z" fill="#2d8a45" opacity="0.7"/>
      {/* Water reflection */}
      <ellipse cx="720" cy="248" rx="100" ry="10" fill="#f5c800" opacity="0.22"/>
      {/* Palms */}
      <line x1="120" y1="280" x2="140" y2="168" stroke="#081a0e" strokeWidth="9"/>
      <ellipse cx="132" cy="162" rx="34" ry="19" fill="#1a6b30" transform="rotate(-18 132 162)"/>
      <ellipse cx="127" cy="157" rx="28" ry="14" fill="#2d8a45" transform="rotate(12 127 157)"/>
      <circle cx="148" cy="158" r="7" fill="#f5c800"/>
      <line x1="1320" y1="280" x2="1300" y2="168" stroke="#081a0e" strokeWidth="9"/>
      <ellipse cx="1308" cy="162" rx="34" ry="19" fill="#1a6b30" transform="rotate(18 1308 162)"/>
      <ellipse cx="1313" cy="157" rx="28" ry="14" fill="#2d8a45" transform="rotate(-12 1313 157)"/>
      <circle cx="1298" cy="158" r="7" fill="#f5c800"/>
      {/* Beach hut */}
      <rect x="654" y="218" width="132" height="46" rx="3" fill="#1a6b30" stroke="#f5c800" strokeWidth="1.5"/>
      <polygon points="630,218 786,218 720,188" fill="#0a3818"/>
      <rect x="684" y="224" width="72" height="14" rx="4" fill="#e91e8c"/>
      <text x="720" y="235" textAnchor="middle" fill="white" fontSize="9" fontFamily="sans-serif" fontWeight="bold">GOA BEACH</text>
    </svg>
  )
}
