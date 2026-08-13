import { useState, useRef, useCallback } from 'react'
import type { GeneratorMode } from '../App'
import CropStep from './CropStep'
import FormStep from './FormStep'
import ResultStep from './ResultStep'
import './GeneratorPage.css'

interface Props {
  mode: GeneratorMode
  onBack: () => void
}

export type Step = 'upload' | 'crop' | 'form' | 'result'

export interface FormData {
  name: string
  role: string
  stack: string
  from: string
  builderClass: string
  builderId: string
}

const BUILDER_CLASSES = [
  'Terminal Wizard', 'Code Sorcerer', 'Ship It Supreme', 'Bug Whisperer',
  'Pixel Perfectionist', 'API Alchemist', 'Deploy Demon', 'Merge Master',
  'Stack Surfer', 'Debug Detective', 'Runtime Ranger', 'Cache Cowboy',
  'Async Avenger', 'Type Safety Titan', 'Git Guru', 'Zero-to-Ship Speedster'
]

function generateBuilderId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let id = 'HH26-'
  for (let i = 0; i < 4; i++) id += chars[Math.floor(Math.random() * chars.length)]
  return id
}

export default function GeneratorPage({ mode, onBack }: Props) {
  const [step, setStep] = useState<Step>('upload')
  const [rawImage, setRawImage] = useState<string | null>(null)
  const [croppedImage, setCroppedImage] = useState<string | null>(null)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    role: '',
    stack: '',
    from: '',
    builderClass: BUILDER_CLASSES[Math.floor(Math.random() * BUILDER_CLASSES.length)],
    builderId: generateBuilderId(),
  })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.match(/image\/(jpeg|jpg|png|heic|heif|webp)/i)) {
      alert('Please upload a JPG, PNG, HEIC, or WebP image.')
      return
    }

    // Convert HEIC if needed (browser usually handles via native)
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setRawImage(result)
      setStep('crop')
    }
    reader.readAsDataURL(file)
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFileSelect(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFileSelect(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => setDragOver(false)

  const handleCropDone = (croppedDataUrl: string) => {
    setCroppedImage(croppedDataUrl)
    if (mode === 'pfp-frame') {
      setStep('result')
    } else {
      setStep('form')
    }
  }

  const handleFormDone = (data: FormData) => {
    setFormData(data)
    setStep('result')
  }

  const handleReset = () => {
    setStep('upload')
    setRawImage(null)
    setCroppedImage(null)
    setFormData({
      name: '',
      role: '',
      stack: '',
      from: '',
      builderClass: BUILDER_CLASSES[Math.floor(Math.random() * BUILDER_CLASSES.length)],
      builderId: generateBuilderId(),
    })
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const stepNumber = step === 'upload' ? 1 : step === 'crop' ? 2 : step === 'form' ? 3 : 4
  const totalSteps = mode === 'pfp-frame' ? 3 : 4

  return (
    <div className="gen-page">
      {/* HEADER */}
      <header className="gen-header">
        <button className="gen-back" onClick={onBack} aria-label="Back to home">
          ← BACK
        </button>
        <div className="gen-header-center">
          <span className="gen-header-mode">
            {mode === 'id-card' ? '🪪 BUILDER ID CARD' : '🖼 PFP FRAME'}
          </span>
        </div>
        <div className="gen-header-steps">
          Step {stepNumber}/{totalSteps}
        </div>
      </header>

      {/* PROGRESS */}
      <div className="gen-progress" role="progressbar" aria-valuenow={stepNumber} aria-valuemin={1} aria-valuemax={totalSteps}>
        <div className="gen-progress-bar" style={{ width: `${(stepNumber / totalSteps) * 100}%` }} />
      </div>

      {/* CONTENT */}
      <main className="gen-main">
        {step === 'upload' && (
          <div className="upload-step">
            <div className="step-eyebrow">STEP 1 OF {totalSteps}</div>
            <h2 className="step-title">Upload Your Photo</h2>
            <p className="step-desc">JPG, PNG, HEIC supported. Portrait or landscape — we handle the crop.</p>

            <div
              className={`upload-zone ${dragOver ? 'upload-zone--dragover' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              aria-label="Click or drag to upload a photo"
              onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
            >
              <div className="upload-zone-icon">
                {dragOver ? '⬇️' : '📸'}
              </div>
              <div className="upload-zone-text">
                <strong>Click to upload</strong> or drag & drop
              </div>
              <div className="upload-zone-hint">JPG · PNG · HEIC · WebP</div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/heic,image/heif,image/webp"
                onChange={handleFileChange}
                className="sr-only"
                aria-hidden="true"
              />
            </div>

            <div className="upload-note">
              <span>🔒</span> Your photo never leaves your device. All processing happens in your browser.
            </div>
          </div>
        )}

        {step === 'crop' && rawImage && (
          <CropStep
            image={rawImage}
            mode={mode}
            totalSteps={totalSteps}
            onDone={handleCropDone}
            onBack={() => setStep('upload')}
          />
        )}

        {step === 'form' && croppedImage && (
          <FormStep
            formData={formData}
            totalSteps={totalSteps}
            onDone={handleFormDone}
            onBack={() => setStep('crop')}
          />
        )}

        {step === 'result' && croppedImage && (
          <ResultStep
            mode={mode}
            croppedImage={croppedImage}
            formData={formData}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  )
}
