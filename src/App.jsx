import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import LockScreen from './components/LockScreen'
import UnlockedPage from './components/UnlockedPage'
import { LOCK_SCREEN, UNLOCKED } from './data/content'

const CONFETTI_COLORS = ['#6E1E2A', '#EFE0E2', '#C5A059', '#FAF6F0', '#D7B2B7']

function fireGentleConfetti() {
  const shared = {
    colors: CONFETTI_COLORS,
    disableForReducedMotion: true,
    ticks: 220,
    gravity: 0.82,
    scalar: 0.9,
  }

  confetti({
    ...shared,
    particleCount: 44,
    spread: 68,
    origin: { y: 0.56 },
  })

  window.setTimeout(() => {
    confetti({
      ...shared,
      particleCount: 24,
      angle: 60,
      spread: 52,
      origin: { x: 0.12, y: 0.64 },
    })
    confetti({
      ...shared,
      particleCount: 24,
      angle: 120,
      spread: 52,
      origin: { x: 0.88, y: 0.64 },
    })
  }, 200)
}

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false)

  useEffect(() => {
    document.title = isUnlocked ? UNLOCKED.pageTitle : LOCK_SCREEN.pageTitle
  }, [isUnlocked])

  const handleUnlock = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setIsUnlocked(true)
    window.setTimeout(() => {
      fireGentleConfetti()
    }, 260)
  }, [])

  const handleRelock = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setIsUnlocked(false)
  }, [])

  return (
    <div className="paper-grain min-h-[100dvh] w-full overflow-x-clip">
      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <LockScreen key="lock" onUnlock={handleUnlock} />
        ) : (
          <UnlockedPage
            key="unlocked"
            onTriggerConfetti={fireGentleConfetti}
            onRelock={handleRelock}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
