import { useEffect, useRef, useState } from 'react'

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
})

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

function getNow() {
  return new Date()
}

export default function Taskbar({
  activeWindow,
  onOpen,
  onSoundEnabledChange,
  onToggleStartMenu,
  soundEnabled,
  startMenuOpen,
  windowStatus,
  windows,
}) {
  const [now, setNow] = useState(getNow)
  const intervalRef = useRef(null)

  useEffect(() => {
    const updateClock = () => setNow(getNow())
    const currentTime = getNow()
    const msUntilNextMinute =
      (60 - currentTime.getSeconds()) * 1000 - currentTime.getMilliseconds()
    const timeout = window.setTimeout(() => {
      updateClock()
      intervalRef.current = window.setInterval(updateClock, 60 * 1000)
    }, msUntilNextMinute)

    return () => {
      window.clearTimeout(timeout)
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [])

  return (
    <footer className="taskbar">
      <button
        aria-expanded={startMenuOpen}
        className={`start-button ${startMenuOpen ? 'is-pressed' : ''}`}
        onClick={onToggleStartMenu}
        type="button"
      >
        <span className="start-flag" />
        Start
      </button>
      <div className="taskbar-divider" />
      <nav className="taskbar-apps" aria-label="Open windows">
        {windows
          .filter((window) => windowStatus[window.id] !== 'closed')
          .map((window) => (
            <button
              className={activeWindow === window.id ? 'is-pressed' : ''}
              data-taskbar-window={window.id}
              key={window.id}
              onClick={() => onOpen(window.id)}
              type="button"
            >
              <span>{window.icon}</span>
              {window.title}
            </button>
          ))}
      </nav>
      <div className="tray-separator" />
      <div className="system-tray" aria-label="System tray">
        <button
          aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          aria-pressed={!soundEnabled}
          className="speaker-button"
          onClick={() => onSoundEnabledChange(!soundEnabled)}
          type="button"
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>
        <div className="clock-wrap">
          <time className="tray-clock" dateTime={now.toISOString()}>
            {timeFormatter.format(now)}
          </time>
          <div className="clock-tooltip" role="tooltip">
            {dateFormatter.format(now)}
          </div>
        </div>
      </div>
    </footer>
  )
}
