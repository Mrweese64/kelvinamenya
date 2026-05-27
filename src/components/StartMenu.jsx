import { motion } from 'framer-motion'

const menuItems = [
  { icon: '📋', label: 'About Me', target: 'about' },
  { icon: '📁', label: 'Projects', target: 'work' },
  { icon: '📄', label: 'Resume', target: 'resume' },
  { icon: '📧', label: 'Contact', target: 'contact' },
  { icon: '🌐', label: 'My Website', target: 'website' },
]

export default function StartMenu({ onClose, onOpenWindow, onShutdown }) {
  const openItem = (id) => {
    onOpenWindow(id)
    onClose()
  }

  return (
    <>
      <button
        aria-label="Close Start menu"
        className="start-menu-dismiss"
        onMouseDown={onClose}
        type="button"
      />
      <motion.nav
        animate={{ opacity: 1, y: 0 }}
        className="start-menu"
        exit={{ opacity: 0, y: 18, transition: { duration: 0.12, ease: 'easeOut' } }}
        initial={{ opacity: 0, y: 26 }}
        onMouseDown={(event) => event.stopPropagation()}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <div className="start-menu-sidebar">
          <span>Kelvin Amenya</span>
        </div>
        <div className="start-menu-items">
          {menuItems.map((item) => (
            <button key={item.target} onClick={() => openItem(item.target)} type="button">
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </button>
          ))}
          <div className="start-menu-divider" />
          <button className="shutdown-item" onClick={onShutdown} type="button">
            <span aria-hidden="true">🔴</span>
            Shut Down
          </button>
        </div>
      </motion.nav>
    </>
  )
}
