import { useEffect, useRef, useState } from 'react'
import type { GeneratorMode } from '../App'
import type { FormData } from './GeneratorPage'
import { drawIDCard } from '../canvas/drawIDCard'
import { drawPFPFrame } from '../canvas/drawPFPFrame'
import './ResultStep.css'

interface Props {
  mode: GeneratorMode
  croppedImage: string
  formData: FormData
  onReset: () => void
}

export default function ResultStep({ mode, croppedImage, formData, onReset }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [rendering, setRendering] = useState(true)
  const [dataUrl, setDataUrl] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      setRendering(true)
      const canvas = canvasRef.current
      if (!canvas) return

      try {
        if (mode === 'id-card') {
          await drawIDCard(canvas, croppedImage, formData)
        } else {
          await drawPFPFrame(canvas, croppedImage)
        }

        if (!cancelled) {
          setDataUrl(canvas.toDataURL('image/png', 0.95))
          setRendering(false)
        }
      } catch (e) {
        console.error('Render error:', e)
        if (!cancelled) setRendering(false)
      }
    }
    run()
    return () => { cancelled = true }
  }, [mode, croppedImage, formData])

  const handleDownload = () => {
    if (!dataUrl) return
    const a = document.createElement('a')
    a.download = mode === 'id-card'
      ? `hh-goa-2026-${formData.name.replace(/\s+/g, '-').toLowerCase() || 'builder'}-id.png`
      : 'hh-goa-2026-pfp-frame.png'
    a.href = dataUrl
    a.click()
  }

  const shareText = mode === 'id-card'
    ? `Just got my Builder ID for HH Goa 2026! 🌴 Building in paradise this Oct 28–31. Who else is shipping? #FrameInGoa #HackerHouse #HHGoa2026`
    : `Setting my vibe for HH Goa 2026! 🌴 See you in Goa, Oct 28–31. #FrameInGoa #HackerHouse #HHGoa2026`

  const handleShareToX = () => {
    const text = encodeURIComponent(shareText)
    const url = `https://twitter.com/intent/tweet?text=${text}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback: select text
    }
  }

  return (
    <div className="result-step">
      <div className="step-eyebrow">
        {mode === 'id-card' ? '🎉 YOUR BUILDER ID CARD IS READY!' : '🎉 YOUR PFP FRAME IS READY!'}
      </div>
      <h2 className="step-title result-title">
        {rendering ? 'Generating…' : 'Download & Share'}
      </h2>

      <div className={`canvas-wrapper ${rendering ? 'canvas-wrapper--loading' : ''}`}>
        {rendering && (
          <div className="canvas-spinner" aria-live="polite" aria-label="Generating your card">
            <div className="spinner-ring" />
            <div className="spinner-text">Generating your {mode === 'id-card' ? 'ID Card' : 'PFP Frame'}…</div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="result-canvas"
          style={{ opacity: rendering ? 0 : 1 }}
          aria-label={mode === 'id-card' ? 'Generated Builder ID Card' : 'Generated PFP Frame'}
        />
      </div>

      {!rendering && (
        <>
          <div className="action-row">
            <button className="btn-primary action-btn" onClick={handleDownload}>
              ⬇️ Download PNG
            </button>
            <button className="btn-pink action-btn" onClick={handleShareToX}>
              𝕏 Share to X
            </button>
          </div>

          <div className="caption-box">
            <div className="caption-header">
              <span className="caption-label">TWEET CAPTION (copy & attach your image)</span>
              <button className="caption-copy-btn" onClick={handleCopyCaption}>
                {copied ? '✓ Copied!' : '📋 Copy'}
              </button>
            </div>
            <p className="caption-text">{shareText}</p>
          </div>

          <div className="share-tip">
            <span>💡</span>
            <span>Download → open X → attach your image → paste caption → tweet with <strong>#FrameInGoa</strong></span>
          </div>

          <button className="btn-reset" onClick={onReset}>
            ↩ Generate Another
          </button>
        </>
      )}
    </div>
  )
}
