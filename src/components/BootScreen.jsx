import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { startBootHum, stopBootHum } from '../sound.js'

const bootLine = 'kelvinamenya.com BIOS v2.0'
const copyrightLine = 'Copyright (c) 2024-2025 Dev Weese'
const systemLines = [
  'Checking system memory... 640KB OK',
  'Loading portfolio modules... OK',
  'Initializing desktop environment... OK',
  'Mounting projects directory... OK',
  'Starting network services... OK',
]

function typeLine(text, startDelay, duration, onUpdate) {
  const timers = []
  const stepDelay = duration / text.length

  for (let index = 1; index <= text.length; index += 1) {
    timers.push(
      window.setTimeout(() => {
        onUpdate(text.slice(0, index))
      }, startDelay + stepDelay * index),
    )
  }

  return timers
}

export default function BootScreen({ onComplete, soundEnabled }) {
  const [biosText, setBiosText] = useState('')
  const [copyrightText, setCopyrightText] = useState('')
  const [visibleSystemLines, setVisibleSystemLines] = useState(0)
  const [showWelcome, setShowWelcome] = useState(false)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    startBootHum(soundEnabled)

    const timers = [
      ...typeLine(bootLine, 120, 760, setBiosText),
      ...typeLine(copyrightLine, 820, 620, setCopyrightText),
      ...systemLines.map((_, index) =>
        window.setTimeout(() => {
          setVisibleSystemLines(index + 1)
        }, 1500 + index * 300),
      ),
      window.setTimeout(() => setShowWelcome(true), 3000),
      window.setTimeout(() => setIsFading(true), 3500),
      window.setTimeout(() => {
        stopBootHum()
        onComplete()
      }, 4050),
    ]

    return () => {
      stopBootHum()
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  return (
    <motion.div
      animate={{ opacity: isFading ? 0 : 1 }}
      className="boot-screen"
      initial={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="boot-terminal" aria-live="polite">
        <p>
          <span>{biosText}</span>
          {!copyrightText && <span className="boot-cursor" />}
        </p>
        <p>
          <span>{copyrightText}</span>
          {copyrightText && visibleSystemLines === 0 && <span className="boot-cursor" />}
        </p>

        <div className="boot-system-lines">
          {systemLines.slice(0, visibleSystemLines).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {showWelcome && <p className="boot-welcome">Welcome, Kelvin.</p>}
      </div>
    </motion.div>
  )
}
