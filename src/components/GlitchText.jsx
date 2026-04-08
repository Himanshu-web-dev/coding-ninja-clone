import { motion } from 'framer-motion'

export default function GlitchText({ children, className = '' }) {
  const glitchVariants = {
    animate: {
      textShadow: [
        '0.05em 0 0 #ff6b35, -0.03em -0.04em 0 #ff0000, 0.025em 0.04em 0 #00ff00',
        '0.05em 0 0 #ff6b35, -0.05em -0.025em 0 #ff0000, -0.05em -0.05em 0 #00ff00',
        '0.05em 0 0 #ff6b35, -0.03em -0.04em 0 #ff0000, 0.025em 0.04em 0 #00ff00',
      ],
    },
  }

  return (
    <motion.span
      className={`inline-block relative ${className}`}
      variants={glitchVariants}
      animate="animate"
      transition={{
        duration: 0.3,
        repeat: Infinity,
        repeatDelay: 4,
      }}
    >
      {children}
    </motion.span>
  )
}
