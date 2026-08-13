import { useEffect, useState } from 'react'
import './SplashScreen.css'

interface Props {
  onComplete: () => void
}

export default function SplashScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = 5000 // 5 seconds
    const steps = 100
    const interval = duration / steps

    let current = 0
    const timer = setInterval(() => {
      current += 1
      setProgress(current)
      if (current >= steps) {
        clearInterval(timer)
        setTimeout(onComplete, 300)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <div className="splash-screen">
      <div className="splash-bg" />
      
      {/* Floating geometric shapes */}
      <div className="splash-shapes" aria-hidden="true">
        <div className="splash-shape splash-shape--1" />
        <div className="splash-shape splash-shape--2" />
        <div className="splash-shape splash-shape--3" />
        <div className="splash-shape splash-shape--4" />
        <div className="splash-shape splash-shape--5" />
      </div>

      {/* Main content */}
      <div className="splash-content">
        {/* Logo */}
        <div className="splash-logo">
          <div className="splash-logo-time">
            2:47<span className="splash-logo-pm">PM</span>
          </div>
          <div className="splash-logo-studio">STUDIO</div>
        </div>

        {/* Title */}
        <div className="splash-title">
          <div className="splash-title-line">HACKER</div>
          <div className="splash-title-goa">
            <span className="splash-goa-badge">गोवा</span>
          </div>
          <div className="splash-title-line">HOUSE</div>
        </div>

        {/* Subtitle */}
        <div className="splash-subtitle">
          <span className="splash-location">GOA, INDIA</span>
          <span className="splash-divider">•</span>
          <span className="splash-date">28 – 31 OCT 2026</span>
        </div>

        {/* Loading bar */}
        <div className="splash-loader">
          <div className="splash-loader-bg">
            <div 
              className="splash-loader-fill" 
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="splash-loader-text">
            GENERATING YOUR EXPERIENCE
            <span className="splash-loader-dots">
              <span style={{ animationDelay: '0s' }}>.</span>
              <span style={{ animationDelay: '0.2s' }}>.</span>
              <span style={{ animationDelay: '0.4s' }}>.</span>
            </span>
          </div>
        </div>

        {/* Hashtag */}
        <div className="splash-hashtag">#FrameInGoa</div>
      </div>
    </div>
  )
}
