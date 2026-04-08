import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight } from 'react-icons/fi';

const ReadyToStart = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section id="ready" ref={ref} className="py-20 bg-white relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-60"
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        ></motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-12 md:p-16 shadow-2xl"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                Ready to <br />
                Transform Your <br />
                Career?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join thousands of students who've launched successful careers in tech. Get started today with industry experts.
              </p>

              {/* Points */}
              <div className="space-y-3 mb-8">
                {['🎓 Learn from Industry Experts', '💼 95% Job Placement Rate', '🏆 12+ Months of Support'].map((point, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + idx * 0.1, duration: 0.6 }}
                    className="flex items-center gap-3 text-white font-semibold"
                  >
                    <span>{point}</span>
                  </motion.div>
                ))}
              </div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex gap-4 flex-wrap"
              >
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-white text-orange-600 font-bold rounded-lg hover:shadow-lg transition-all flex items-center gap-2 group"
                >
                  Start Free Trial
                  <FiArrowRight className="group-hover:translate-x-1 transition" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all"
                >
                  Schedule a Call
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right - Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="grid grid-cols-1 gap-4"
            >
              {[
                { num: '100K+', text: 'Students Trained' },
                { num: '500+', text: 'Hiring Partners' },
                { num: '9+', text: 'Years Legacy' },
                { num: '95%', text: 'Placement Rate' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/15 backdrop-blur-md rounded-xl p-4 border border-white/20"
                >
                  <p className="text-2xl md:text-3xl font-black text-white">{stat.num}</p>
                  <p className="text-white/80 text-sm font-medium">{stat.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Shine Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl"
            animate={{ x: ['100%', '-100%'] }}
            transition={{ duration: 3, repeat: Infinity }}
          ></motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReadyToStart;
