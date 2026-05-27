import { motion } from 'framer-motion'

const introLines = [
  'Hello, I am Kelvin Wise Amenya, a Software Engineer based in Ghana.',
  'I build practical web systems, polished interfaces, and reliable tools for people and businesses.',
  'Feel free to explore my space, change a few wallpapers, check out my projects, and open my previous portfolio in the browser.',
  'PS: If sound effects are not your thing, you can disable them from the taskbar.',
]

export default function SceneCanvas() {
  return (
    <div className="scene-panel">
      <div className="hello-background" aria-hidden="true">
        <motion.span
          animate={{ opacity: [0.3, 0.75, 0.3], scale: [1, 1.08, 1] }}
          className="hello-orbit hello-orbit-one"
          transition={{ duration: 5.5, ease: 'easeInOut', repeat: Infinity }}
        />
        <motion.span
          animate={{ opacity: [0.2, 0.55, 0.2], y: [0, -8, 0] }}
          className="hello-orbit hello-orbit-two"
          transition={{ duration: 4.2, ease: 'easeInOut', repeat: Infinity }}
        />
      </div>

      <motion.div
        animate="visible"
        className="hello-intro"
        initial="hidden"
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: 0.15,
              staggerChildren: 0.22,
            },
          },
        }}
      >
        <motion.p
          className="hello-kicker"
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
          }}
        >
          boot message
        </motion.p>
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
          }}
        >
          Welcome to my desktop.
        </motion.h2>
        <div className="hello-lines">
          {introLines.map((line) => (
            <motion.p
              key={line}
              variants={{
                hidden: { opacity: 0, x: -14 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.38, ease: 'easeOut' } },
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          className="hello-caret"
          transition={{ duration: 0.9, repeat: Infinity }}
        >
          _
        </motion.div>
      </motion.div>
    </div>
  )
}
