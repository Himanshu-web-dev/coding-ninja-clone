import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight } from 'react-icons/fi';

const JoinCommunity = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section ref={ref} className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        ></motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-lg font-bold text-orange-400 lowercase">Your Journey with</h2>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          whileHover={{ scale: 1.05, rotateX: 5 }}
          className="relative group mx-auto w-full max-w-xl"
        >
          {/* Shadow */}
          <motion.div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-16 bg-orange-600/30 rounded-full blur-3xl"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          ></motion.div>

          {/* Card */}
          <div className="bg-gradient-to-br from-orange-400 via-orange-500 to-red-600 rounded-3xl p-12 md:p-16 relative overflow-hidden shadow-2xl">
            {/* Card Background Animations */}
            <motion.div
              className="absolute top-4 right-8 w-32 h-32 bg-white/15 rounded-full blur-2xl"
              animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            ></motion.div>
            <motion.div
              className="absolute bottom-4 left-8 w-24 h-24 bg-white/10 rounded-full blur-2xl"
              animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 1 }}
            ></motion.div>

            {/* Content */}
            <div className="relative z-10 text-center">
              {/* Ninja Icon - Animated */}
              <motion.div
                className="text-7xl md:text-8xl mb-8 inline-block"
                animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                🥷
              </motion.div>

              {/* Main Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 leading-tight"
              >
                Learn Coding
              </motion.h2>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-2xl md:text-3xl text-white/95 font-bold mb-8"
              >
                Like a Ninja
              </motion.p>

              {/* CTA Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.8 }}
                whileHover={{ scale: 1.08, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 md:px-10 py-3 md:py-4 bg-white/95 text-orange-600 font-bold rounded-xl hover:bg-white shadow-lg hover:shadow-xl transition-all text-base md:text-lg flex items-center justify-center gap-2 group mx-auto"
              >
                Start Your Journey
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>

              {/* Shine Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100"
                animate={{ x: ['100%', '-100%'] }}
                transition={{ duration: 2, repeat: Infinity }}
              ></motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 md:mt-20"
        >
          {[
            { num: '100K+', label: 'Students Active' },
            { num: '95%', label: 'Placement Rate' },
            { num: '500+', label: 'Companies Hiring' },
            { num: '9+', label: 'Years Running' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + idx * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-orange-500/15 to-red-500/15 border border-orange-500/30 rounded-2xl p-4 md:p-6 text-center backdrop-blur-sm"
            >
              <motion.p
                className="text-2xl md:text-3xl lg:text-4xl font-black text-orange-300 mb-1 md:mb-2"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
              >
                {stat.num}
              </motion.p>
              <p className="text-gray-300 font-semibold text-xs md:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default JoinCommunity;
