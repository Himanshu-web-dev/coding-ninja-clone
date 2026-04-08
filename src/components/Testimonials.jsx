import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const [hoveredId, setHoveredId] = useState(null)

  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'Software Developer at Google',
      image: '👨‍💼',
      text: 'Coding Ninjas helped me master DSA and land my dream job at Google. The courses are comprehensive and the instructors are amazing!',
      rating: 5
    },
    {
      id: 2,
      name: 'Priya Desai',
      role: 'Full Stack Developer',
      image: '👩‍💻',
      text: 'The practical approach and real-world projects made all the difference. I was able to build a complete portfolio.',
      rating: 5
    },
    {
      id: 3,
      name: 'Amit Singh',
      role: 'Senior Software Engineer',
      image: '👨‍🔬',
      text: 'Best platform for learning coding. The community support and mentorship is outstanding. Highly recommended!',
      rating: 5
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, x: -100, rotateY: -90 },
    visible: { 
      opacity: 1, 
      x: 0, 
      rotateY: 0,
      transition: { duration: 0.8, type: 'spring', stiffness: 100 } 
    }
  }

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-white via-orange-50 to-white relative overflow-hidden">
      {/* Animated decorative elements */}
      <motion.div
        className="absolute top-10 right-10 text-9xl opacity-10 font-bold"
        animate={{
          rotate: [-20, 20, -20],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        "
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-10 text-9xl opacity-10 font-bold"
        animate={{
          rotate: [20, -20, 20],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        "
      </motion.div>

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
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            👥 What Our Students Say
          </motion.h2>
          <p className="text-lg text-gray-600">Success stories from thousands of learners</p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial) => (
            <motion.div 
              key={testimonial.id}
              onHoverStart={() => setHoveredId(testimonial.id)}
              onHoverEnd={() => setHoveredId(null)}
              variants={cardVariants}
              style={{ perspective: 1200 }}
            >
              {/* Gradient border effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 opacity-0 group-hover:opacity-100 -z-10 blur"
                animate={hoveredId === testimonial.id ? { rotate: 360 } : { rotate: 0 }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              <motion.div 
                className="bg-gradient-to-br from-white to-orange-50 p-8 rounded-2xl border border-gray-200 hover:border-orange-300 transition-all h-full relative group"
                whileHover={{ 
                  y: -15,
                  boxShadow: '0 30px 60px rgba(255, 107, 53, 0.2)',
                }}
                animate={hoveredId === testimonial.id ? { 
                  scale: 1.02,
                  rotateZ: 2,
                } : { 
                  scale: 1,
                  rotateZ: 0,
                }}
              >
                {/* Star rating with animation */}
                <motion.div 
                  className="flex gap-1 mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.span 
                      key={i} 
                      className="text-2xl"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={hoveredId === testimonial.id ? { 
                        scale: [1, 1.2, 1],
                        rotate: [0, 360, 0],
                      } : { 
                        scale: 1, 
                        rotate: 0,
                      }}
                      transition={{ 
                        delay: i * 0.1 + 0.3, 
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      ⭐
                    </motion.span>
                  ))}
                </motion.div>
                
                {/* Testimonial text */}
                <motion.p 
                  className="text-gray-700 mb-8 leading-relaxed font-medium italic relative before:content-[''] before:absolute before:left-0 before:top-0 before:text-6xl before:text-orange-200 before:opacity-30 before:-z-10"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  "{testimonial.text}"
                </motion.p>
                
                {/* Profile section */}
                <motion.div 
                  className="flex items-center gap-4 pt-6 border-t-2 border-gray-100"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.span 
                    className="text-5xl"
                    animate={hoveredId === testimonial.id ? { 
                      scale: 1.2, 
                      rotate: 20,
                    } : { 
                      scale: 1, 
                      rotate: 0,
                    }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {testimonial.image}
                  </motion.span>

                  <div className="flex-1 min-w-0">
                    <motion.p 
                      className="font-bold text-gray-900 truncate"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.45 }}
                    >
                      {testimonial.name}
                    </motion.p>
                    <motion.p 
                      className="text-sm text-orange-600 font-semibold truncate"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                    >
                      {testimonial.role}
                    </motion.p>
                  </div>
                </motion.div>

                {/* Decorative line */}
                <motion.div
                  className="h-1 bg-gradient-to-r from-orange-400 to-transparent rounded-full mt-6"
                  initial={{ scaleX: 0 }}
                  animate={hoveredId === testimonial.id ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
