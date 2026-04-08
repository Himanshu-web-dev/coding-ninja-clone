import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'

export default function Stats() {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })
  const [counts, setCounts] = useState([0, 0, 0, 0])

  const stats = [
    { number: 50, suffix: 'K+', label: 'Active Learners' },
    { number: 200, suffix: '+', label: 'Courses Available' },
    { number: 95, suffix: '%', label: 'Success Rate' },
    { number: 10, suffix: 'K+', label: 'Jobs Placed' },
  ]

  // Counter animation
  useEffect(() => {
    if (!inView) return
    
    const intervals = stats.map((stat, index) => {
      let current = 0
      const target = stat.number
      const increment = target / 50
      
      return setInterval(() => {
        current += increment
        if (current >= target) {
          setCounts(prev => {
            const newCounts = [...prev]
            newCounts[index] = target
            return newCounts
          })
          clearInterval(intervals[index])
        } else {
          setCounts(prev => {
            const newCounts = [...prev]
            newCounts[index] = Math.floor(current)
            return newCounts
          })
        }
      }, 30)
    })

    return () => intervals.forEach(interval => clearInterval(interval))
  }, [inView])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.7, type: 'spring' } 
    }
  }

  return (
    <section 
      ref={ref} 
      className="relative py-16 md:py-28 overflow-hidden"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500"
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%, 0% 50%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Overlay with moving particles */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)
          `,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div 
          className="grid md:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center backdrop-blur-sm bg-white/10 rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all relative group"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.1, 
                y: -10,
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
              }}
            >
              {/* Gradient blob background */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 -z-10"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                style={{
                  background: 'radial-gradient(circle, white, transparent)',
                }}
              />

              <motion.div
                className="text-6xl md:text-7xl font-black text-white mb-3 drop-shadow-lg"
                key={counts[index]}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 0.4 }}
              >
                {counts[index]}{stat.suffix}
              </motion.div>

              <motion.p 
                className="text-lg md:text-xl text-white/90 font-semibold"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.5 }}
              >
                {stat.label}
              </motion.p>

              {/* Bottom accent line */}
              <motion.div
                className="h-1 bg-white/30 rounded-full mt-6"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ 
                  delay: 0.8 + index * 0.1,
                  duration: 0.8,
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating icons in background */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white/10 text-8xl font-bold"
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 20 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        >
          🎓
        </motion.div>
      ))}
    </section>
  )
}
