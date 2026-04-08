import { motion } from 'framer-motion'

export default function AnimatedButton({ children, variant = 'primary', ...props }) {
  const isPrimary = variant === 'primary'

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{ perspective: 1000 }}
    >
      <motion.button
        className={`px-8 py-3 rounded-lg font-semibold transition-all relative overflow-hidden ${
          isPrimary
            ? 'bg-orange-500 text-white hover:bg-orange-600'
            : 'px-8 py-3 border-2 border-orange-500 text-orange-500 hover:bg-orange-50'
        }`}
        whileHover={{
          boxShadow: '0 20px 40px rgba(255, 107, 53, 0.4)',
          rotateX: 5,
          rotateY: 5,
        }}
        whileTap={{
          boxShadow: '0 5px 15px rgba(255, 107, 53, 0.2)',
          rotateX: 0,
          rotateY: 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 30,
        }}
        {...props}
      >
        <motion.span
          className="relative z-10 flex items-center gap-2"
          whileHover={{ letterSpacing: '0.05em' }}
        >
          {children}
        </motion.span>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
          animate={{
            x: ['300%', '-300%'],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
      </motion.button>
    </motion.div>
  )
}
