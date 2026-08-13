import { useState, useCallback } from 'react'
import Cropper from 'react-easy-crop'
import type { Point, Area } from 'react-easy-crop'
import type { GeneratorMode } from '../App'
import './CropStep.css'

interface Props {
  image: string
  mode: GeneratorMode
  totalSteps: number
  onDone: (croppedDataUrl: string) => void
  onBack: () => void
}

async function getCroppedImg(
  imageSrc: string,
  pixelCrop: Area,
  circular: boolean,
  outW: number,
  outH: number
): Promise<string> {
  const image = await createImageBitmap(await (await fetch(imageSrc)).blob())
  const canvas = document.createElement('canvas')
  canvas.width  = outW
  canvas.height = outH
  const ctx = canvas.getContext('2d')!

  if (circular) {
    ctx.beginPath()
    ctx.arc(outW / 2, outH / 2, Math.min(outW, outH) / 2, 0, Math.PI * 2)
    ctx.clip()
  }

  ctx.drawImage(
    image,
    pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height,
    0, 0, outW, outH
  )

  return canvas.toDataURL('image/png', 0.95)
}

export default function CropStep({ image, mode, totalSteps, onDone, onBack }: Props) {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)
  const [processing, setProcessing] = useState(false)

  // id-card: portrait crop (3:4) to fill the right panel
  // pfp-frame: circle (1:1)
  const aspect     = mode === 'id-card' ? 3 / 4 : 1
  const cropShape  = mode === 'pfp-frame' ? 'round' : 'rect'
  const borderCol  = mode === 'pfp-frame' ? '#f5c800' : '#e91e8c'

  const onCropComplete = useCallback((_: Area, pixels: Area) => {
    setCroppedAreaPixels(pixels)
  }, [])

  const handleDone = async () => {
    if (!croppedAreaPixels) return
    setProcessing(true)
    try {
      // Output dimensions: id-card → 480×640 portrait, pfp-frame → 600×600
      const [outW, outH] = mode === 'id-card' ? [480, 640] : [600, 600]
      const result = await getCroppedImg(
        image,
        croppedAreaPixels,
        mode === 'pfp-frame',
        outW, outH
      )
      onDone(result)
    } catch (e) {
      console.error(e)
      alert('Error cropping image. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="crop-step">
      <div className="step-eyebrow">STEP 2 OF {totalSteps}</div>
      <h2 className="step-title">Crop Your Photo</h2>
      <p className="step-desc">
        {mode === 'pfp-frame'
          ? 'Position your face in the circle for the best PFP.'
          : 'Frame your portrait — head and shoulders work best.'}
      </p>

      <div className="crop-container">
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          cropShape={cropShape}
          onCropChange={setCrop}
          onCropComplete={onCropComplete}
          onZoomChange={setZoom}
          showGrid={false}
          style={{
            containerStyle: { borderRadius: '12px', overflow: 'hidden' },
            cropAreaStyle:  { border: `3px solid ${borderCol}` },
          }}
        />
      </div>

      <div className="crop-zoom">
        <label className="zoom-label" htmlFor="zoom-range">
          <span>🔍</span> Zoom
        </label>
        <input
          id="zoom-range"
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          className="zoom-range"
          aria-label="Zoom"
        />
        <span className="zoom-value">{zoom.toFixed(1)}×</span>
      </div>

      <div className="step-nav">
        <button className="btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn-primary" onClick={handleDone} disabled={processing}>
          {processing ? <>⏳ Processing…</> : <>Use this crop →</>}
        </button>
      </div>
    </div>
  )
}
