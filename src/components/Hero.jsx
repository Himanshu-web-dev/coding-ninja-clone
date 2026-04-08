import { motion } from 'framer-motion'

export default function Hero() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, type: 'spring' } }
  }

  return (
    <section className="relative bg-gradient-to-br from-white via-teal-50/40 to-blue-50/40 py-16 md:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Heading */}
            <div>
              <motion.h1 
                className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Master Coding
                <br />
                Skills
              </motion.h1>
              <motion.p
                className="text-4xl md:text-5xl lg:text-6xl font-black text-teal-600"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Like a Ninja
              </motion.p>
            </div>

            {/* Description */}
            <motion.p 
              className="text-base md:text-lg text-gray-600 leading-relaxed max-w-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Learn programming from industry experts. Start your coding journey with interactive courses, real projects, and hands-on experience.
            </motion.p>

            {/* Buttons */}
            <motion.div 
              className="flex gap-4 flex-wrap pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 transition shadow-lg hover:shadow-teal-500/40"
              >
                ✨ Get Started For Free
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-teal-500 text-teal-600 font-bold rounded-lg hover:bg-teal-50 transition"
              >
                📹 Watch Demo
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="flex gap-8 pt-4 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              {[
                { num: '50K+', label: 'Learners' },
                { num: '200+', label: 'Courses' },
                { num: '95%', label: 'Placement' }
              ].map((stat, index) => (
                <div key={index}>
                  <p className="font-black text-2xl text-gray-900">{stat.num}</p>
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="hidden md:block relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="relative h-80 lg:h-96">
              {/* Teal + blue glass base */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-400/80 via-cyan-500/70 to-blue-500/70 rounded-[32px] shadow-2xl border border-white/30"></div>
              <div className="absolute inset-6 bg-white/15 rounded-[28px] border border-white/30 backdrop-blur-md"></div>

              {/* Glass core */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: [0, 6, -6, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
              >
                  <div className="w-40 h-40 rounded-full bg-white/20 border border-white/40 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] flex items-center justify-center">
                  <div className="text-white text-sm font-semibold uppercase tracking-widest">Code Lab</div>
                </div>
              </motion.div>

              {/* Orbit ring */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-64 h-64 rounded-full border border-white/30"></div>
              </motion.div>

              {/* Floating badges */}
              {[
                { label: 'Live Projects', x: '10%', y: '18%' },
                { label: 'Mentor Support', x: '68%', y: '12%' },
                { label: 'Placement Prep', x: '70%', y: '70%' },
                { label: 'Interview Kits', x: '18%', y: '72%' },
              ].map((chip, idx) => (
                <motion.div
                  key={chip.label}
                  className="absolute px-3 py-1 bg-white/15 text-white text-xs font-semibold rounded-full border border-white/25 backdrop-blur-md"
                  style={{ left: chip.x, top: chip.y }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + idx, repeat: Infinity, delay: idx * 0.2 }}
                >
                  {chip.label}
                </motion.div>
              ))}

              {/* Small orbiting dots */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <div className="absolute top-8 left-1/2 w-2 h-2 rounded-full bg-white"></div>
                <div className="absolute bottom-10 left-12 w-2 h-2 rounded-full bg-white/80"></div>
                <div className="absolute top-20 right-10 w-2 h-2 rounded-full bg-white/70"></div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Floating code elements */}
      <motion.div
        className="absolute top-20 right-10 text-gray-300 text-6xl opacity-20"
        animate={{
          y: [0, 30, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      >
        &lt;/&gt;
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-10 text-gray-300 text-6xl opacity-20"
        animate={{
          y: [0, -30, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
      >
        { }
      </motion.div>
    </section>
  )
}
