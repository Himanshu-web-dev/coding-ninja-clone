import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Card3D from './3DCard'
import { useState } from 'react'

export default function Courses() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [hoveredId, setHoveredId] = useState(null)

  const courses = [
    {
      id: 1,
      title: 'Python for Beginners',
      instructor: 'Rahul Mehta',
      rating: 4.8,
      students: 15234,
      price: 'Free',
      level: 'Beginner',
      duration: '6 weeks',
      icon: '🐍',
      icon_bg: 'from-green-400 to-green-600',
      description: 'Master Python fundamentals with hands-on projects',
      modules: 24,
      badge: 'Best Seller',
      color: 'from-green-100 to-green-50'
    },
    {
      id: 2,
      title: 'Web Development with React',
      instructor: 'Priya Singh',
      rating: 4.9,
      students: 12456,
      price: '₹2,999',
      level: 'Intermediate',
      duration: '8 weeks',
      icon: '⚛️',
      icon_bg: 'from-blue-400 to-cyan-600',
      description: 'Build modern SPAs with React & advanced patterns',
      modules: 32,
      badge: 'Top Rated',
      color: 'from-blue-100 to-blue-50'
    },
    {
      id: 3,
      title: 'Data Structures & Algorithms',
      instructor: 'Amit Kumar',
      rating: 4.7,
      students: 18900,
      price: '₹3,499',
      level: 'Intermediate',
      duration: '10 weeks',
      icon: '📊',
      icon_bg: 'from-purple-400 to-purple-600',
      description: 'Master DSA for coding interviews and competitions',
      modules: 40,
      badge: 'Most Popular',
      color: 'from-purple-100 to-purple-50'
    },
    {
      id: 4,
      title: 'Full Stack Development',
      instructor: 'Neha Sharma',
      rating: 4.9,
      students: 9234,
      price: '₹4,999',
      level: 'Advanced',
      duration: '12 weeks',
      icon: '🌐',
      icon_bg: 'from-pink-400 to-rose-600',
      description: 'Complete full-stack mastery with modern tech stack',
      modules: 48,
      badge: 'Premium',
      color: 'from-pink-100 to-pink-50'
    },
    {
      id: 5,
      title: 'JavaScript Mastery',
      instructor: 'Vikram Patel',
      rating: 4.8,
      students: 14567,
      price: '₹2,499',
      level: 'Intermediate',
      duration: '7 weeks',
      icon: '⚡',
      icon_bg: 'from-yellow-400 to-amber-600',
      description: 'Deep dive into JavaScript ES6+ and modern concepts',
      modules: 28,
      badge: 'Trending',
      color: 'from-yellow-100 to-yellow-50'
    },
    {
      id: 6,
      title: 'Machine Learning Basics',
      instructor: 'Dr. Ananya Roy',
      rating: 4.9,
      students: 8234,
      price: '₹3,999',
      level: 'Advanced',
      duration: '10 weeks',
      icon: '🤖',
      icon_bg: 'from-indigo-400 to-indigo-600',
      description: 'AI/ML fundamentals with Python and TensorFlow',
      modules: 36,
      badge: 'New Course',
      color: 'from-indigo-100 to-indigo-50'
    },
    {
      id: 7,
      title: 'Mobile App Development',
      instructor: 'Sarah Ahmed',
      rating: 4.8,
      students: 11200,
      price: '₹3,799',
      level: 'Intermediate',
      duration: '9 weeks',
      icon: '📱',
      icon_bg: 'from-teal-400 to-teal-600',
      description: 'React Native & Flutter for iOS and Android',
      modules: 35,
      badge: 'Hot Deal',
      color: 'from-teal-100 to-teal-50'
    },
    {
      id: 8,
      title: 'Cloud & DevOps Mastery',
      instructor: 'Rohan Kumar',
      rating: 4.7,
      students: 6890,
      price: '₹4,299',
      level: 'Advanced',
      duration: '8 weeks',
      icon: '☁️',
      icon_bg: 'from-orange-400 to-red-600',
      description: 'AWS, Docker, Kubernetes & CI/CD pipelines',
      modules: 30,
      badge: 'Expert Course',
      color: 'from-orange-100 to-orange-50'
    },
  ]

  const filteredCourses = selectedLevel === 'all' 
    ? courses 
    : courses.filter(c => c.level === selectedLevel)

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
    hidden: { opacity: 0, y: 80, rotateX: -20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.7, type: 'spring', stiffness: 80 } 
    }
  }

  const levelVariants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <section id="courses" className="py-16 md:py-28 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-teal-200 to-blue-200 rounded-full blur-3xl opacity-20 -z-10"
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-200 to-teal-200 rounded-full blur-3xl opacity-20 -z-10"
        animate={{
          x: [0, -100, 0],
          y: [0, 100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-4 px-6 py-2 rounded-full bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <p className="text-teal-700 font-bold text-sm">OUR COURSES</p>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-7xl font-black text-gray-900 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Master Your Skills
          </motion.h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Learn from industry leaders with hands-on projects and real-world experience
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {['all', 'Beginner', 'Intermediate', 'Advanced'].map((level, index) => (
            <motion.button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-6 py-3 rounded-full font-bold transition-all ${
                selectedLevel === level
                  ? 'bg-gradient-to-r from-teal-600 to-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              variants={levelVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {level === 'all' ? 'All Levels' : `${level}`}
            </motion.button>
          ))}
        </motion.div>

        {/* Courses Grid */}
        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          layout
        >
          {filteredCourses.map((course) => (
            <motion.div
              key={course.id}
              variants={cardVariants}
              onHoverStart={() => setHoveredId(course.id)}
              onHoverEnd={() => setHoveredId(null)}
              layout
            >
              <Card3D>
                <motion.div 
                  className={`h-full rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-gray-100 bg-gradient-to-br ${course.color} group relative`}
                  whileHover={{ 
                    y: -15,
                    boxShadow: '0 40px 80px rgba(0,0,0,0.15)'
                  }}
                >
                  {/* Badge */}
                  <motion.div
                    className="absolute top-4 right-4 z-20"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={hoveredId === course.id ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -90 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <span className="px-3 py-1 bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-bold rounded-full shadow-lg">
                      {course.badge}
                    </span>
                  </motion.div>

                  {/* Icon Container - Enhanced */}
                  <motion.div 
                    className={`bg-gradient-to-br ${course.icon_bg} h-40 flex items-center justify-center relative overflow-hidden`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {/* Animated background elements */}
                    <motion.div
                      className="absolute inset-0 opacity-20"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      style={{
                        background: 'radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />

                    <motion.span 
                      className="text-8xl relative z-10"
                      animate={hoveredId === course.id ? { 
                        scale: [1, 1.3, 1],
                        rotate: [0, 360, 0],
                        y: [0, -10, 0],
                      } : { 
                        y: [0, -8, 0],
                      }}
                      transition={{ 
                        duration: hoveredId === course.id ? 0.6 : 2.5,
                        repeat: hoveredId === course.id ? 0 : Infinity,
                      }}
                    >
                      {course.icon}
                    </motion.span>
                  </motion.div>

                  {/* Content */}
                  <div className="p-6 flex flex-col h-full">
                    {/* Title */}
                    <motion.h3 
                      className="text-lg font-bold text-gray-900 mb-2 line-clamp-2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ delay: 0.2 }}
                    >
                      {course.title}
                    </motion.h3>

                    {/* Description */}
                    <motion.p 
                      className="text-sm text-gray-600 mb-3 line-clamp-2"
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ delay: 0.25 }}
                    >
                      {course.description}
                    </motion.p>

                    {/* Instructor with avatar */}
                    <motion.div 
                      className="flex items-center gap-2 mb-4"
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                        {course.instructor[0]}
                      </div>
                      <span className="text-xs text-gray-700 font-semibold truncate">{course.instructor}</span>
                    </motion.div>

                    {/* Stats */}
                    <motion.div 
                      className="grid grid-cols-2 gap-2 mb-4 pb-4 border-b border-gray-200"
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ delay: 0.35 }}
                    >
                      <div className="bg-white/60 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Rating</p>
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">⭐</span>
                          <span className="font-bold text-gray-900">{course.rating}</span>
                        </div>
                      </div>
                      <div className="bg-white/60 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Modules</p>
                        <p className="font-bold text-gray-900">{course.modules}</p>
                      </div>
                      <div className="bg-white/60 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Duration</p>
                        <p className="font-bold text-gray-900 text-sm">{course.duration}</p>
                      </div>
                      <div className="bg-white/60 rounded-lg p-2">
                        <p className="text-xs text-gray-600">Students</p>
                        <p className="font-bold text-gray-900 text-sm">{(course.students/1000).toFixed(1)}K</p>
                      </div>
                    </motion.div>

                    {/* Price and CTA */}
                    <motion.div 
                      className="mt-auto space-y-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="flex justify-between items-center">
                        <motion.span 
                          className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600"
                          animate={hoveredId === course.id ? { scale: 1.1 } : { scale: 1 }}
                        >
                          {course.price}
                        </motion.span>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                          course.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {course.level}
                        </span>
                      </div>

                      <motion.button 
                        className="w-full bg-gradient-to-r from-teal-600 to-blue-600 text-white py-3 rounded-xl hover:shadow-lg transition font-bold flex items-center justify-center gap-2"
                        whileHover={{ scale: 1.05, boxShadow: '0 15px 35px rgba(13, 148, 136, 0.35)' }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>🎯 Enroll Now</span>
                        <motion.span
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          →
                        </motion.span>
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 bg-black pointer-events-none"
                    animate={hoveredId === course.id ? { opacity: 0.05 } : { opacity: 0 }}
                  />
                </motion.div>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="group relative px-10 py-4 rounded-2xl font-bold text-lg overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 opacity-100 group-hover:opacity-110 transition-all" />
            
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
              animate={{
                x: ['300%', '-300%'],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            />

            <motion.span 
              className="relative text-white flex items-center gap-2 justify-center"
              whileHover={{ letterSpacing: '0.05em' }}
            >
              📚 Explore All {courses.length} Courses
              <motion.span
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                ✨
              </motion.span>
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
