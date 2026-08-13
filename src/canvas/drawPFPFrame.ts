// Helper: load image
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.crossOrigin = 'anonymous'
    img.src = src
  })
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number,
  w: number, h: number,
  r: number
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number, y: number,
  size: number, color: string
) {
  ctx.save()
  ctx.fillStyle = color
  ctx.translate(x, y)
  for (let i = 0; i < 4; i++) {
    ctx.save()
    ctx.rotate((i / 4) * Math.PI * 2)
    ctx.beginPath()
    ctx.ellipse(0, -size / 2, 1.8, size / 2, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  ctx.beginPath()
  ctx.arc(0, 0, size * 0.25, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function drawMiniPalm(
  ctx: CanvasRenderingContext2D,
  x: number, y: number,
  color: string,
  scale = 1
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(0, 20)
  ctx.bezierCurveTo(-3, 4, 3, -10, 0, -22)
  ctx.stroke()
  // fronds
  const fronds: [number, number, number, number][] = [
    [-16, -18, -28, -26],
    [16, -18, 28, -26],
    [-10, -22, -20, -30],
    [10, -22, 20, -30],
    [0, -22, 0, -32],
  ]
  ctx.lineWidth = 2
  fronds.forEach(([cx, cy, ex, ey]) => {
    ctx.beginPath()
    ctx.moveTo(0, -20)
    ctx.quadraticCurveTo(cx, cy, ex, ey)
    ctx.stroke()
  })
  // coconut
  ctx.fillStyle = '#f5c800'
  ctx.beginPath()
  ctx.arc(-5, -16, 4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

export async function drawPFPFrame(canvas: HTMLCanvasElement, photoDataUrl: string) {
  const S = 700
  canvas.width = S
  canvas.height = S
  const cx = S / 2
  const cy = S / 2
  const ctx = canvas.getContext('2d')!

  // ── BACKGROUND ──────────────────────────────────────────────
  // Rich gradient background
  const bgGrad = ctx.createRadialGradient(cx, cy - 60, 80, cx, cy, S * 0.72)
  bgGrad.addColorStop(0, '#1d6b35')
  bgGrad.addColorStop(0.5, '#0d4a1f')
  bgGrad.addColorStop(1, '#071a0d')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, S, S)

  // Subtle grid pattern
  ctx.save()
  ctx.globalAlpha = 0.04
  ctx.strokeStyle = '#f5c800'
  ctx.lineWidth = 1
  for (let i = 0; i < S; i += 40) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, S); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(S, i); ctx.stroke()
  }
  ctx.globalAlpha = 1
  ctx.restore()

  // ── OUTER DECORATIVE RINGS ───────────────────────────────────
  // Outermost dashed ring
  ctx.save()
  ctx.strokeStyle = '#f5c800'
  ctx.lineWidth = 1.5
  ctx.setLineDash([10, 6])
  ctx.globalAlpha = 0.35
  ctx.beginPath()
  ctx.arc(cx, cy, 330, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.globalAlpha = 1
  ctx.restore()

  // ── CORNER PALM TREES ────────────────────────────────────────
  drawMiniPalm(ctx, 58, 68, '#2d8a45', 1.4)
  drawMiniPalm(ctx, S - 58, 68, '#2d8a45', 1.4)
  drawMiniPalm(ctx, 58, S - 68, '#2d8a45', 1.4)
  drawMiniPalm(ctx, S - 58, S - 68, '#2d8a45', 1.4)

  // ── SPARKLES ─────────────────────────────────────────────────
  const sparklePos = [
    [cx, 34], [cx, S - 34],
    [34, cy], [S - 34, cy],
    [110, 100], [S - 110, 100],
    [110, S - 100], [S - 110, S - 100],
    [cx - 160, cy - 200], [cx + 160, cy - 200],
    [cx - 160, cy + 200], [cx + 160, cy + 200],
  ]
  sparklePos.forEach(([sx, sy], i) => {
    const size = i < 4 ? 9 : 6
    drawSparkle(ctx, sx, sy, size, i % 3 === 0 ? '#f5c800' : '#e91e8c')
  })

  // ── PHOTO RINGS ───────────────────────────────────────────────
  const photoR = 248

  // Deep shadow behind photo
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.6)'
  ctx.shadowBlur = 40
  ctx.shadowOffsetY = 8
  ctx.fillStyle = '#000'
  ctx.beginPath()
  ctx.arc(cx, cy, photoR + 18, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Thick outer dark ring
  ctx.strokeStyle = '#071a0d'
  ctx.lineWidth = 24
  ctx.beginPath()
  ctx.arc(cx, cy, photoR + 10, 0, Math.PI * 2)
  ctx.stroke()

  // Yellow ring
  ctx.strokeStyle = '#f5c800'
  ctx.lineWidth = 9
  ctx.beginPath()
  ctx.arc(cx, cy, photoR + 8, 0, Math.PI * 2)
  ctx.stroke()

  // White thin ring
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(cx, cy, photoR + 2, 0, Math.PI * 2)
  ctx.stroke()

  // Pink inner ring
  ctx.strokeStyle = '#e91e8c'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.arc(cx, cy, photoR - 3, 0, Math.PI * 2)
  ctx.stroke()

  // ── PHOTO ────────────────────────────────────────────────────
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, photoR - 6, 0, Math.PI * 2)
  ctx.clip()
  const photoImg = await loadImage(photoDataUrl)
  ctx.drawImage(
    photoImg,
    cx - (photoR - 6), cy - (photoR - 6),
    (photoR - 6) * 2, (photoR - 6) * 2
  )
  ctx.restore()

  // ── TOP BADGE ─────────────────────────────────────────────────
  // Drop shadow
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.5)'
  ctx.shadowBlur = 16
  ctx.shadowOffsetY = 4

  const tbW = 230, tbH = 60, tbY = 16
  roundedRect(ctx, cx - tbW / 2, tbY, tbW, tbH, 30)
  ctx.fillStyle = '#e91e8c'
  ctx.fill()
  ctx.restore()

  // Border
  ctx.strokeStyle = '#f5c800'
  ctx.lineWidth = 2.5
  roundedRect(ctx, cx - tbW / 2, tbY, tbW, tbH, 30)
  ctx.stroke()

  // Text
  ctx.fillStyle = '#ffffff'
  ctx.font = '900 20px "Space Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText('HH GOA 2026', cx, tbY + 28)

  ctx.font = '700 11px "Space Grotesk", sans-serif'
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  ctx.fillText('HACKER HOUSE · INDIA', cx, tbY + 46)

  // ── BOTTOM BADGE ──────────────────────────────────────────────
  const bbW = 300, bbH = 70, bbY = S - bbH - 16

  // Shadow
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.5)'
  ctx.shadowBlur = 16
  ctx.shadowOffsetY = -4

  roundedRect(ctx, cx - bbW / 2, bbY, bbW, bbH, 35)
  ctx.fillStyle = '#071a0d'
  ctx.fill()
  ctx.restore()

  // Yellow thick border
  ctx.strokeStyle = '#f5c800'
  ctx.lineWidth = 3
  roundedRect(ctx, cx - bbW / 2, bbY, bbW, bbH, 35)
  ctx.stroke()

  // Inner pink accent line
  ctx.strokeStyle = '#e91e8c'
  ctx.lineWidth = 1.5
  roundedRect(ctx, cx - bbW / 2 + 6, bbY + 6, bbW - 12, bbH - 12, 29)
  ctx.stroke()

  // Text — big and bold
  ctx.fillStyle = '#f5c800'
  ctx.font = '900 26px "Space Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText('#FrameInGoa', cx, bbY + 34)

  ctx.font = '700 13px "Space Grotesk", sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText('28 – 31 OCT 2026 · GOA, INDIA', cx, bbY + 55)

  // ── SIDE BADGES ───────────────────────────────────────────────
  // Left side pill
  ctx.save()
  ctx.translate(36, cy)
  ctx.rotate(-Math.PI / 2)
  roundedRect(ctx, -64, -18, 128, 36, 18)
  ctx.fillStyle = '#1a6b30'
  ctx.fill()
  ctx.strokeStyle = '#f5c800'
  ctx.lineWidth = 2
  roundedRect(ctx, -64, -18, 128, 36, 18)
  ctx.stroke()
  ctx.fillStyle = '#f5c800'
  ctx.font = '800 13px "Space Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('BUILD · SHIP', 0, 0)
  ctx.restore()

  // Right side pill
  ctx.save()
  ctx.translate(S - 36, cy)
  ctx.rotate(Math.PI / 2)
  roundedRect(ctx, -64, -18, 128, 36, 18)
  ctx.fillStyle = '#e91e8c'
  ctx.fill()
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 2
  roundedRect(ctx, -64, -18, 128, 36, 18)
  ctx.stroke()
  ctx.fillStyle = '#ffffff'
  ctx.font = '800 13px "Space Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('LAUNCH 🚀', 0, 0)
  ctx.restore()
}
