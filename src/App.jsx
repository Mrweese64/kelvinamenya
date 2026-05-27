import { useState } from 'react'
import { motion } from 'framer-motion'
import BootScreen from './components/BootScreen.jsx'
import Desktop from './components/Desktop.jsx'

const bootSessionKey = 'kelvinamenya.bootComplete'
const muteStorageKey = 'kelvinamenya.soundMuted'

function hasCompletedBoot() {
  try {
    return window.sessionStorage.getItem(bootSessionKey) === 'true'
  } catch {
    return false
  }
}

function getInitialSoundEnabled() {
  try {
    return window.localStorage.getItem(muteStorageKey) !== 'true'
  } catch {
    return true
  }
}

export default function App() {
  const [showBoot, setShowBoot] = useState(() => !hasCompletedBoot())
  const [soundEnabled, setSoundEnabled] = useState(getInitialSoundEnabled)

  const updateSoundEnabled = (enabled) => {
    setSoundEnabled(enabled)

    try {
      window.localStorage.setItem(muteStorageKey, enabled ? 'false' : 'true')
    } catch {
      // Sound preference is nice to have; the UI should still work.
    }
  }

  const finishBoot = () => {
    try {
      window.sessionStorage.setItem(bootSessionKey, 'true')
    } catch {
      // Session storage can fail in private or restricted contexts; the desktop should still load.
    }

    setShowBoot(false)
  }

  if (showBoot) {
    return <BootScreen onComplete={finishBoot} soundEnabled={soundEnabled} />
  }

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="desktop-fade-shell"
      initial={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Desktop onSoundEnabledChange={updateSoundEnabled} soundEnabled={soundEnabled} />
    </motion.div>
  )
}
