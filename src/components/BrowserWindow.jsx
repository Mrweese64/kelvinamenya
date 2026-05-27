import { useState } from 'react'
import { Rnd } from 'react-rnd'
import { motion } from 'framer-motion'

const addressUrl = 'https://prevport.kelvinamenya.com/'
const websiteUrl = '/previous-portfolio/index.html'

export default function BrowserWindow({
  active,
  animationDelta = { x: 0, y: 0 },
  animationKind = 'open',
  defaultPosition,
  id,
  isMaximized,
  isMobile,
  minHeight = 360,
  minWidth = 520,
  onClose,
  onDragStop,
  onFocus,
  onMaximize,
  onMinimize,
  onResizeStop,
  rect,
  transformOrigin = 'center center',
  zIndex,
}) {
  const [refreshNonce, setRefreshNonce] = useState(0)
  const isMinimizing = animationKind === 'minimize'
  const frameUrl = refreshNonce === 0 ? websiteUrl : `${websiteUrl}?refresh=${refreshNonce}`
  const windowFrame = (
    <motion.section
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      className={`browser-window ${active ? 'is-active' : ''}`}
      data-window-frame={id}
      exit={{
        opacity: 0,
        scale: 0.95,
        x: isMinimizing ? animationDelta.x : 0,
        y: isMinimizing ? animationDelta.y : 0,
        transition: { duration: 0.15, ease: 'easeOut' },
      }}
      initial={{
        opacity: 0,
        scale: 0.95,
        x: animationKind === 'restore' ? animationDelta.x : 0,
        y: animationKind === 'restore' ? animationDelta.y : 0,
      }}
      style={{ transformOrigin }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <header className="title-bar browser-title-bar">
        <div className="title-copy">
          {isMobile && (
            <button className="mobile-back-button" aria-label="Back from My Website" onClick={onClose} type="button">
              ←
            </button>
          )}
          <span className="title-icon">IE</span>
          <span>My Website - Internet Explorer</span>
        </div>
        {!isMobile && (
          <div className="window-controls">
            <button aria-label="Minimize My Website - Internet Explorer" onClick={onMinimize} type="button">
              _
            </button>
            <button
              aria-label={`${isMaximized ? 'Restore' : 'Maximize'} My Website - Internet Explorer`}
              onClick={onMaximize}
              type="button"
            >
              □
            </button>
            <button aria-label="Close My Website - Internet Explorer" onClick={onClose} type="button">
              x
            </button>
          </div>
        )}
      </header>
      <div className="browser-toolbar">
        <button aria-label="Back" type="button">
          ←
        </button>
        <button aria-label="Forward" type="button">
          →
        </button>
        <button aria-label="Refresh" onClick={() => setRefreshNonce((current) => current + 1)} type="button">
          🔄
        </button>
        <input aria-label="Address" readOnly type="text" value={addressUrl} />
      </div>
      <div className="browser-content">
        <iframe key={refreshNonce} src={frameUrl} title="prevport.kelvinamenya.com" />
      </div>
    </motion.section>
  )

  if (isMobile) {
    return (
      <div className="mobile-window-shell" style={{ zIndex }} onMouseDown={onFocus}>
        {windowFrame}
      </div>
    )
  }

  return (
    <Rnd
      bounds="parent"
      className="window-rnd"
      default={defaultPosition}
      disableDragging={isMaximized}
      dragHandleClassName="browser-title-bar"
      enableResizing={!isMaximized}
      minHeight={minHeight}
      minWidth={minWidth}
      onDragStart={onFocus}
      onDragStop={onDragStop}
      onMouseDown={onFocus}
      onResizeStart={onFocus}
      onResizeStop={onResizeStop}
      position={{ x: rect.x, y: rect.y }}
      size={{ width: rect.width, height: rect.height }}
      style={{ zIndex }}
    >
      {windowFrame}
    </Rnd>
  )
}
