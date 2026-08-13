import { useState } from 'react'
import HomePage from './components/HomePage'
import GeneratorPage from './components/GeneratorPage'
import SplashScreen from './components/SplashScreen'
import './App.css'

export type GeneratorMode = 'id-card' | 'pfp-frame'
export type AppPage = 'splash' | 'home' | 'generator'

export default function App() {
  const [page, setPage] = useState<AppPage>('splash')
  const [mode, setMode] = useState<GeneratorMode>('id-card')

  const goToGenerator = (selectedMode: GeneratorMode) => {
    setMode(selectedMode)
    setPage('generator')
  }

  const goHome = () => setPage('home')

  if (page === 'splash') {
    return <SplashScreen onComplete={() => setPage('home')} />
  }

  return (
    <div className="app">
      {page === 'home' ? (
        <HomePage onGenerate={goToGenerator} />
      ) : (
        <GeneratorPage mode={mode} onBack={goHome} />
      )}
    </div>
  )
}
