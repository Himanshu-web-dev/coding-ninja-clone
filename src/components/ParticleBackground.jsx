import { motion } from 'framer-motion'

export default function ParticleBackground() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    left: Math.random() * 100,
  }))

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute bg-orange-400 rounded-full opacity-10"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: '-10px',
          }}
          animate={{
            y: typeof window !== 'undefined' ? window.innerHeight + 100 : 900,
            x: Math.random() > 0.5 ? 100 : -100,
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Gradient orbs */}
      <motion.div
        className="absolute w-96 h-96 bg-gradient-to-r from-orange-500 to-transparent rounded-full blur-3xl opacity-5"
        animate={{
          x: [-100, 100, -100],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          top: '10%',
          left: '10%',
        }}
      />
      
      <motion.div
        className="absolute w-72 h-72 bg-gradient-to-r from-red-500 to-transparent rounded-full blur-3xl opacity-5"
        animate={{
          x: [100, -100, 100],
          y: [100, 0, 100],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          bottom: '10%',
          right: '5%',
        }}
      />
    </div>
  )
}
