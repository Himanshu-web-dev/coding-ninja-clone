import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Features() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  const features = [
    { icon: '🎓', title: 'Expert Instructors', description: 'Learn from industry professionals with years of experience' },
    { icon: '🚀', title: 'Real Projects', description: 'Build portfolio-worthy projects from day one' },
    { icon: '💬', title: '24/7 Support', description: 'Get help from community and mentors anytime' },
    { icon: '📱', title: 'Learn Anywhere', description: 'Access courses on mobile, tablet, and desktop' },
    { icon: '🏆', title: 'Certifications', description: 'Earn recognized certificates upon completion' },
    { icon: '💼', title: 'Job Ready', description: 'Get interview preparation and job placement assistance' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.6, type: 'spring', stiffness: 100 } 
    }
  }

  return (
    <section id="features" className="py-16 md:py-24 bg-gradient-to-br from-white via-teal-50/40 to-white relative overflow-hidden">
      {/* Animated background blobs */}
      <motion.div
        className="absolute top-0 left-0 w-80 h-80 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -z-10"
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
      />
      <motion.div
        className="absolute top-0 right-0 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -z-10"
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-5xl md:text-6xl font-black text-gray-900 mb-4"
          >
            Why Choose Coding Ninjas?
          </motion.h2>
          <p className="text-lg text-gray-600 mt-4">Everything you need to become a successful programmer</p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="relative group"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                rotateX: 5,
                rotateY: 5,
              }}
              style={{
                perspective: 1000,
              }}
            >
              {/* 3D card with gradient border */}
              <motion.div
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 blur transition-all duration-300 -z-10"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              <motion.div 
                className="relative p-8 rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm hover:border-teal-300 transition-colors duration-300 h-full"
                whileHover={{
                  boxShadow: '0 25px 50px rgba(13, 148, 136, 0.2)',
                }}
              >
                {/* Icon container with 3D rotation */}
                <motion.div 
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center mb-6 relative overflow-hidden"
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 360,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                  }}
                >
                  <motion.span 
                    className="text-3xl"
                    animate={{ 
                      rotateZ: [0, 10, 0, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                    }}
                  >
                    {feature.icon}
                  </motion.span>
                </motion.div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                {/* Animated bottom border */}
                <motion.div
                  className="mt-6 h-1 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.1 + 0.3,
                    duration: 0.8,
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
