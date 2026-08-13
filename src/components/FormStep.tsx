import { useState } from 'react'
import type { FormData } from './GeneratorPage'
import './FormStep.css'

interface Props {
  formData: FormData
  totalSteps: number
  onDone: (data: FormData) => void
  onBack: () => void
}

const BUILDER_CLASSES = [
  'Terminal Wizard', 'Code Sorcerer', 'Ship It Supreme', 'Bug Whisperer',
  'Pixel Perfectionist', 'API Alchemist', 'Deploy Demon', 'Merge Master',
  'Stack Surfer', 'Debug Detective', 'Runtime Ranger', 'Cache Cowboy',
  'Async Avenger', 'Type Safety Titan', 'Git Guru', 'Zero-to-Ship Speedster'
]

const STACK_SUGGESTIONS = [
  'React + Node.js', 'Next.js + Prisma', 'Python + FastAPI',
  'Flutter + Firebase', 'Go + Postgres', 'Rust + WASM',
  'Vue + Supabase', 'Svelte + PocketBase', 'React Native',
  'Solidity + Hardhat', 'AI / ML Engineer', 'DevOps / Cloud'
]

const ROLES = [
  'Full Stack Developer', 'Frontend Engineer', 'Backend Engineer',
  'Mobile Developer', 'AI/ML Engineer', 'DevOps Engineer',
  'Designer', 'Product Manager', 'Blockchain Developer',
  'Founder', 'Student', 'Hacker'
]

export default function FormStep({ formData: initial, totalSteps, onDone, onBack }: Props) {
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  const set = (key: keyof FormData, value: string) => {
    setData(prev => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }))
  }

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormData, string>> = {}
    if (!data.name.trim()) errs.name = 'Name is required'
    if (!data.role.trim()) errs.role = 'Role is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    onDone(data)
  }

  const randomBuilderClass = () => {
    const options = BUILDER_CLASSES.filter(c => c !== data.builderClass)
    set('builderClass', options[Math.floor(Math.random() * options.length)])
  }

  return (
    <div className="form-step">
      <div className="step-eyebrow">STEP 3 OF {totalSteps}</div>
      <h2 className="step-title">Fill Your Details</h2>
      <p className="step-desc">A few quick fields to personalize your card.</p>

      <form className="builder-form" onSubmit={handleSubmit} noValidate>
        {/* NAME */}
        <div className={`form-field ${errors.name ? 'form-field--error' : ''}`}>
          <label htmlFor="name" className="form-label">
            Your Name <span className="form-required">*</span>
          </label>
          <input
            id="name"
            type="text"
            className="form-input"
            placeholder="e.g. Yash Sharma"
            value={data.name}
            onChange={e => set('name', e.target.value)}
            maxLength={32}
            autoFocus
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <span id="name-error" className="form-error">{errors.name}</span>}
        </div>

        {/* ROLE */}
        <div className={`form-field ${errors.role ? 'form-field--error' : ''}`}>
          <label htmlFor="role" className="form-label">
            Role / Title <span className="form-required">*</span>
          </label>
          <div className="form-input-with-chips">
            <input
              id="role"
              type="text"
              className="form-input"
              placeholder="e.g. Full Stack Developer"
              value={data.role}
              onChange={e => set('role', e.target.value)}
              maxLength={36}
              aria-describedby={errors.role ? 'role-error' : undefined}
            />
            <div className="chip-row" role="group" aria-label="Role suggestions">
              {ROLES.slice(0, 5).map(r => (
                <button key={r} type="button" className="chip" onClick={() => set('role', r)}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          {errors.role && <span id="role-error" className="form-error">{errors.role}</span>}
        </div>

        {/* STACK */}
        <div className="form-field">
          <label htmlFor="stack" className="form-label">Tech Stack</label>
          <div className="form-input-with-chips">
            <input
              id="stack"
              type="text"
              className="form-input"
              placeholder="e.g. React + Node.js"
              value={data.stack}
              onChange={e => set('stack', e.target.value)}
              maxLength={36}
            />
            <div className="chip-row" role="group" aria-label="Stack suggestions">
              {STACK_SUGGESTIONS.slice(0, 5).map(s => (
                <button key={s} type="button" className="chip" onClick={() => set('stack', s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FROM */}
        <div className="form-field">
          <label htmlFor="from" className="form-label">Building From</label>
          <input
            id="from"
            type="text"
            className="form-input"
            placeholder="e.g. Mumbai, Bangalore, Pune…"
            value={data.from}
            onChange={e => set('from', e.target.value)}
            maxLength={24}
          />
        </div>

        {/* BUILDER CLASS */}
        <div className="form-field">
          <label className="form-label">
            Builder Class
            <span className="form-sublabel"> (auto-generated — reshuffle anytime)</span>
          </label>
          <div className="builder-class-row">
            <div className="builder-class-value">{data.builderClass}</div>
            <button type="button" className="btn-shuffle" onClick={randomBuilderClass} aria-label="Randomize builder class">
              🔀 Reshuffle
            </button>
          </div>
        </div>

        <div className="form-builder-id">
          <span className="form-label">Builder ID</span>
          <code className="builder-id-code">{data.builderId}</code>
        </div>

        <div className="step-nav">
          <button type="button" className="btn-secondary" onClick={onBack}>← Back</button>
          <button type="submit" className="btn-primary">
            Generate Card →
          </button>
        </div>
      </form>
    </div>
  )
}
