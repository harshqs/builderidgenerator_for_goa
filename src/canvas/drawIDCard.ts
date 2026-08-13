import type { FormData } from '../components/GeneratorPage'

/* ═══════════════════════════════════════════════════════════
   PREMIUM LANYARD BADGE DESIGN
   960×580px landscape | Modern geometric style
   ═══════════════════════════════════════════════════════════ */

const C = {
  cream:       '#f4f1e8',
  creamDark:   '#e5e0cc',
  greenDeep:   '#0a3618',
  greenMid:    '#0f5a28',
  greenBright: '#1a8038',
  teal:        '#00b89e',
  tealLight:   '#00e6ca',
  yellow:      '#ffc800',
  gold:        '#ffb000',
  pink:        '#ff1a75',
  pinkBright:  '#ff4d94',
  orange:      '#ff6b35',
  dark:        '#0a120e',
  darkGray:    '#1a1e1a',
  white:       '#ffffff',
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload  = () => resolve(img)
    img.onerror = reject
    img.crossOrigin = 'anonymous'
    img.src = src
  })
}

function rr(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arc(x + w - r, y + r, r, -Math.PI/2, 0)
  ctx.arc(x + w - r, y + h - r, r, 0, Math.PI/2)
  ctx.arc(x + r, y + h - r, r, Math.PI/2, Math.PI)
  ctx.arc(x + r, y + r, r, Math.PI, -Math.PI/2)
  ctx.closePath()
}

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════════ */
export async function drawIDCard(
  canvas: HTMLCanvasElement,
  photoDataUrl: string,
  data: FormData
) {
  const W = 960, H = 580
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  ctx.textBaseline = 'alphabetic'

  /* ══════════════════════════════════════════════════════════
     BASE LAYERS
     ══════════════════════════════════════════════════════════ */

  // Deep shadow
  ctx.save()
  ctx.shadowColor   = 'rgba(0,0,0,0.45)'
  ctx.shadowBlur    = 40
  ctx.shadowOffsetY = 16
  rr(ctx, 0, 0, W, H, 24)
  ctx.fillStyle = '#000'
  ctx.fill()
  ctx.restore()

  // Clip to card shape
  ctx.save()
  rr(ctx, 0, 0, W, H, 24)
  ctx.clip()

  // Base: cream background
  ctx.fillStyle = C.cream
  ctx.fillRect(0, 0, W, H)

  /* ══════════════════════════════════════════════════════════
     LEFT PANEL — Branding section (45% width)
     ══════════════════════════════════════════════════════════ */
  const leftW = Math.round(W * 0.45)  // 432px

  // Green gradient base
  const greenGrad = ctx.createLinearGradient(0, 0, 0, H)
  greenGrad.addColorStop(0,   C.greenDeep)
  greenGrad.addColorStop(0.4, C.greenMid)
  greenGrad.addColorStop(1,   C.greenBright)
  ctx.fillStyle = greenGrad
  ctx.fillRect(0, 0, leftW, H)

  // Geometric pattern overlay
  ctx.save()
  ctx.globalAlpha = 0.08
  ctx.fillStyle = C.yellow
  for (let y = -20; y < H + 20; y += 25) {
    for (let x = -20; x < leftW + 20; x += 25) {
      const offset = (Math.floor(y / 25) % 2) * 12.5
      ctx.beginPath()
      ctx.arc(x + offset, y, 3, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.globalAlpha = 1
  ctx.restore()

  // Top accent strip
  ctx.fillStyle = C.yellow
  ctx.fillRect(0, 0, leftW, 6)

  // Bottom accent strip
  const accentGrad = ctx.createLinearGradient(0, H - 6, 0, H)
  accentGrad.addColorStop(0, C.teal)
  accentGrad.addColorStop(1, C.tealLight)
  ctx.fillStyle = accentGrad
  ctx.fillRect(0, H - 6, leftW, 6)

  /* ── 2:47PM logo ── */
  ctx.save()
  ctx.fillStyle = C.yellow
  ctx.font = 'bold 16px "Bebas Neue",sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText('2:47PM', 28, 42)
  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.font = '600 9px "Space Mono",monospace'
  ctx.fillText('STUDIO', 28, 56)
  ctx.restore()

  /* ── HACKER HOUSE title ── */
  ctx.save()
  ctx.translate(28, 140)

  // HACKER
  ctx.font = 'bold 78px "Bebas Neue",sans-serif'
  ctx.fillStyle = C.yellow
  ctx.textAlign = 'left'
  ctx.shadowColor = 'rgba(0,0,0,0.4)'
  ctx.shadowBlur  = 8
  ctx.shadowOffsetY = 3
  ctx.fillText('HACKER', 0, 0)

  // HOUSE
  ctx.fillText('HOUSE', 0, 70)
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0

  // गोवा badge
  ctx.save()
  ctx.translate(290, 18)
  ctx.rotate(-0.06)
  ctx.shadowColor = 'rgba(255,26,117,0.6)'
  ctx.shadowBlur  = 18
  rr(ctx, -48, -20, 96, 40, 8)
  ctx.fillStyle = C.pink
  ctx.fill()
  ctx.restore()
  ctx.save()
  ctx.translate(290, 18)
  ctx.rotate(-0.06)
  ctx.fillStyle = C.white
  ctx.font = 'bold 22px "Space Grotesk",sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('गोवा', 0, 0)
  ctx.restore()

  ctx.restore()

  /* ── Event details card ── */
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.25)'
  ctx.shadowBlur  = 12
  rr(ctx, 28, 270, leftW - 56, 70, 10)
  ctx.fillStyle = 'rgba(0,0,0,0.35)'
  ctx.fill()
  ctx.restore()

  ctx.fillStyle = C.yellow
  ctx.font = '700 11px "Space Mono",monospace'
  ctx.textAlign = 'left'
  ctx.fillText('GOA, INDIA', 42, 292)
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.font = '600 13px "Space Grotesk",sans-serif'
  ctx.fillText('28 – 31 OCTOBER 2026', 42, 312)
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.font = '500 10px "Space Mono",monospace'
  ctx.fillText('2:47 PM STUDIO', 42, 328)

  /* ── QR CODE — Clean professional design ── */
  const qrX = 28, qrY = 360, qrSize = 92

  // Outer decorative border with gradient
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.25)'
  ctx.shadowBlur  = 12
  const qrBorderGrad = ctx.createLinearGradient(qrX - 4, qrY - 4, qrX + qrSize + 4, qrY + qrSize + 4)
  qrBorderGrad.addColorStop(0, C.yellow)
  qrBorderGrad.addColorStop(0.5, C.teal)
  qrBorderGrad.addColorStop(1, C.pink)
  rr(ctx, qrX - 4, qrY - 4, qrSize + 8, qrSize + 8, 10)
  ctx.strokeStyle = qrBorderGrad
  ctx.lineWidth = 3
  ctx.stroke()
  ctx.restore()

  // White background
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.2)'
  ctx.shadowBlur  = 8
  rr(ctx, qrX, qrY, qrSize, qrSize, 6)
  ctx.fillStyle = C.white
  ctx.fill()
  ctx.restore()

  // QR CODE GRID — 21×21 standard QR (version 1)
  const qrGrid = 21  // standard QR size
  const cellSize = Math.floor((qrSize - 20) / qrGrid)  // fit within padding
  const qrPad = (qrSize - cellSize * qrGrid) / 2

  // Generate a clean QR-like pattern
  const pattern: number[][] = Array.from({ length: qrGrid }, () => Array(qrGrid).fill(0))

  // Position detection patterns (3 corners: top-left, top-right, bottom-left)
  const drawPositionPattern = (startRow: number, startCol: number) => {
    // 7×7 outer square
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (r === 0 || r === 6 || c === 0 || c === 6 ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
          if (startRow + r < qrGrid && startCol + c < qrGrid) {
            pattern[startRow + r][startCol + c] = 1
          }
        }
      }
    }
  }

  drawPositionPattern(0, 0)           // top-left
  drawPositionPattern(0, qrGrid - 7)  // top-right
  drawPositionPattern(qrGrid - 7, 0)  // bottom-left

  // Timing patterns (horizontal and vertical lines)
  for (let i = 8; i < qrGrid - 8; i++) {
    pattern[6][i] = i % 2 === 0 ? 1 : 0
    pattern[i][6] = i % 2 === 0 ? 1 : 0
  }

  // Random data modules (simplified)
  for (let r = 0; r < qrGrid; r++) {
    for (let c = 0; c < qrGrid; c++) {
      if (pattern[r][c] === 0) {
        // Skip position patterns and timing
        if (!((r < 9 && c < 9) || (r < 9 && c >= qrGrid - 8) || (r >= qrGrid - 8 && c < 9))) {
          pattern[r][c] = (r * qrGrid + c * 3 + r * c) % 3 === 0 ? 1 : 0
        }
      }
    }
  }

  // Draw QR cells
  ctx.fillStyle = C.dark
  for (let r = 0; r < qrGrid; r++) {
    for (let c = 0; c < qrGrid; c++) {
      if (pattern[r][c] === 1) {
        ctx.fillRect(
          qrX + qrPad + c * cellSize,
          qrY + qrPad + r * cellSize,
          cellSize - 0.5,
          cellSize - 0.5
        )
      }
    }
  }

  // Add colored accents on position patterns AFTER drawing base pattern
  const positionAccents = [
    { row: 2, col: 2, size: 3, color: C.pink },      // top-left center
    { row: 2, col: qrGrid - 5, size: 3, color: C.yellow },  // top-right center
    { row: qrGrid - 5, col: 2, size: 3, color: C.teal },    // bottom-left center
  ]

  positionAccents.forEach(({ row, col, size, color }) => {
    ctx.fillStyle = color
    ctx.fillRect(
      qrX + qrPad + col * cellSize,
      qrY + qrPad + row * cellSize,
      cellSize * size - 0.5,
      cellSize * size - 0.5
    )
  })

  // Label below QR
  ctx.fillStyle = C.white
  ctx.font = '600 8px "Space Mono",monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText('📱 SCAN TO CONNECT', qrX + qrSize / 2, qrY + qrSize + 16)

  /* ── Diagonal accent ── */
  ctx.save()
  ctx.globalAlpha = 0.15
  ctx.fillStyle = C.teal
  ctx.beginPath()
  ctx.moveTo(leftW - 80, 0)
  ctx.lineTo(leftW + 40, 0)
  ctx.lineTo(leftW - 120, H)
  ctx.lineTo(leftW - 240, H)
  ctx.closePath()
  ctx.fill()
  ctx.restore()

  /* ══════════════════════════════════════════════════════════
     RIGHT PANEL — Photo + Info (55% width)
     ══════════════════════════════════════════════════════════ */
  const rightX = leftW

  /* ── Photo section background ── */
  ctx.fillStyle = C.creamDark
  ctx.fillRect(rightX, 0, W - rightX, H * 0.58)

  // Photo
  const photoImg = await loadImage(photoDataUrl)
  const photoH = H * 0.58 - 24  // leave padding top/bottom
  const photoW = photoH * 0.75  // portrait 3:4
  const photoX = rightX + (W - rightX - photoW) / 2
  const photoY = 12

  // Photo shadow
  ctx.save()
  ctx.shadowColor   = 'rgba(0,0,0,0.35)'
  ctx.shadowBlur    = 20
  ctx.shadowOffsetY = 8
  rr(ctx, photoX, photoY, photoW, photoH, 12)
  ctx.fillStyle = '#000'
  ctx.fill()
  ctx.restore()

  // Draw photo clipped
  ctx.save()
  rr(ctx, photoX, photoY, photoW, photoH, 12)
  ctx.clip()
  const ph = photoImg.height, pw = photoImg.width
  const scale = Math.max(photoW / pw, photoH / ph)
  const dw = pw * scale, dh = ph * scale
  const dx = photoX + (photoW - dw) / 2
  const dy = photoY + (photoH - dh) / 2
  ctx.drawImage(photoImg, dx, dy, dw, dh)
  ctx.restore()

  // Photo border
  ctx.strokeStyle = 'rgba(0,0,0,0.12)'
  ctx.lineWidth = 2
  rr(ctx, photoX, photoY, photoW, photoH, 12)
  ctx.stroke()

  /* ── BUILDER badge corner ── */
  ctx.save()
  ctx.translate(photoX + photoW - 62, photoY + 8)
  ctx.shadowColor = 'rgba(255,192,0,0.5)'
  ctx.shadowBlur  = 12
  rr(ctx, 0, 0, 70, 26, 6)
  ctx.fillStyle = C.yellow
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = C.dark
  ctx.font = 'bold 11px "Space Mono",monospace'
  ctx.textAlign = 'center'
  ctx.fillText('BUILDER', photoX + photoW - 27, photoY + 24)

  /* ── Info panel ── */
  const infoY = H * 0.58
  ctx.fillStyle = C.cream
  ctx.fillRect(rightX, infoY, W - rightX, H - infoY)

  // Accent line
  ctx.fillStyle = C.teal
  ctx.fillRect(rightX, infoY, W - rightX, 3)

  const infoX = rightX + 32
  const infoW = W - rightX - 64

  /* ── Name ── */
  const nameStr = (data.name || 'YOUR NAME').toUpperCase()
  const nameFontSize = nameStr.length > 14 ? 28 : 34
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.15)'
  ctx.shadowBlur  = 6
  ctx.fillStyle = C.dark
  ctx.font = `bold ${nameFontSize}px "Space Grotesk",sans-serif`
  ctx.textAlign = 'left'
  ctx.fillText(nameStr, infoX, infoY + 38)
  ctx.restore()

  /* ── Role pill ── */
  const roleStr = (data.role || 'BUILDER').toUpperCase()
  ctx.font = 'bold 11px "Space Mono",monospace'
  const roleW = ctx.measureText(roleStr).width + 32
  ctx.save()
  rr(ctx, infoX, infoY + 48, roleW, 24, 12)
  ctx.fillStyle = C.teal
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = C.white
  ctx.textAlign = 'center'
  ctx.fillText(roleStr, infoX + roleW / 2, infoY + 64)

  /* ── Details grid ── */
  const detailsY = infoY + 88
  const col1X = infoX
  const col2X = infoX + infoW / 2

  const details: [number, string, string][] = [
    [col1X, 'ID', data.builderId],
    [col2X, 'STACK', data.stack || 'Full Stack'],
    [col1X, 'FROM', data.from || 'India'],
    [col2X, 'CLASS', data.builderClass || 'Code Sorcerer'],
  ]

  details.forEach(([x, label, value], i) => {
    const y = detailsY + Math.floor(i / 2) * 32
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    ctx.font = '700 8px "Space Mono",monospace'
    ctx.textAlign = 'left'
    ctx.fillText(label, x, y)
    ctx.fillStyle = C.dark
    ctx.font = '600 11px "Space Grotesk",sans-serif'
    const maxLen = 20
    const disp = value.length > maxLen ? value.slice(0, maxLen - 1) + '…' : value
    ctx.fillText(disp, x, y + 16)
  })

  /* ── Hashtag strip ── */
  const hashY = H - 42
  ctx.save()
  ctx.shadowColor = 'rgba(255,26,117,0.4)'
  ctx.shadowBlur  = 14
  rr(ctx, rightX + 24, hashY, W - rightX - 48, 32, 16)
  ctx.fillStyle = C.pink
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = C.white
  ctx.font = 'bold 14px "Space Mono",monospace'
  ctx.textAlign = 'center'
  ctx.fillText('✦  #FRAMEINGOA  ✦', (rightX + W) / 2, hashY + 21)

  /* ══════════════════════════════════════════════════════════
     FINISHING TOUCHES
     ══════════════════════════════════════════════════════════ */

  // Release clip
  ctx.restore()

  // Card border
  ctx.strokeStyle = 'rgba(0,0,0,0.08)'
  ctx.lineWidth = 3
  rr(ctx, 1.5, 1.5, W - 3, H - 3, 24)
  ctx.stroke()

  // Punch hole
  ctx.save()
  ctx.fillStyle = C.creamDark
  ctx.beginPath()
  ctx.arc(W / 2, 0, 18, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  ctx.save()
  ctx.fillStyle = C.dark
  ctx.globalAlpha = 0.6
  ctx.beginPath()
  ctx.arc(W / 2, 6, 10, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  ctx.save()
  ctx.strokeStyle = '#888'
  ctx.lineWidth = 2.5
  ctx.shadowColor = 'rgba(255,255,255,0.3)'
  ctx.shadowBlur  = 4
  ctx.beginPath()
  ctx.arc(W / 2, 6, 12, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}
