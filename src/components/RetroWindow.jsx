import { Rnd } from 'react-rnd'
import { motion } from 'framer-motion'

export default function RetroWindow({
  active,
  animationDelta = { x: 0, y: 0 },
  animationKind = 'open',
  children,
  defaultPosition,
  id,
  isMaximized,
  isMobile,
  minHeight = 210,
  minWidth = 300,
  onClose,
  onDragStop,
  onFocus,
  onMaximize,
  onMinimize,
  onResizeStop,
  rect,
  transformOrigin = 'center center',
  title,
  windowIcon,
  zIndex,
}) {
  const isMinimizing = animationKind === 'minimize'
  const windowFrame = (
    <motion.section
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      className={`retro-window ${active ? 'is-active' : ''}`}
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
      <header className="title-bar">
        <div className="title-copy">
          {isMobile && (
            <button className="mobile-back-button" aria-label={`Back from ${title}`} onClick={onClose} type="button">
              ←
            </button>
          )}
          <span className="title-icon">{windowIcon}</span>
          <span>{title}</span>
        </div>
        {!isMobile && (
          <div className="window-controls">
            <button aria-label={`Minimize ${title}`} onClick={onMinimize} type="button">
              _
            </button>
            <button
              aria-label={`${isMaximized ? 'Restore' : 'Maximize'} ${title}`}
              onClick={onMaximize}
              type="button"
            >
              □
            </button>
            <button aria-label={`Close ${title}`} onClick={onClose} type="button">
              x
            </button>
          </div>
        )}
      </header>
      <div className="menu-bar">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Help</span>
      </div>
      <div className="window-body">{children}</div>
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
      dragHandleClassName="title-bar"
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
