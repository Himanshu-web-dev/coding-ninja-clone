import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const WhyChooseUs = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const reasons = [
    {
      icon: '🎓',
      title: 'Expert Instructors',
      desc: '50+ instructors with 5+ years industry experience',
      benefits: ['MAANG company alumni', 'Live mentorship', 'Industry insights'],
    },
    {
      icon: '💼',
      title: '95% Placement Rate',
      desc: 'Guaranteed job opportunities with top companies',
      benefits: ['500+ hiring partners', 'Job guarantee', 'Career support'],
    },
    {
      icon: '🤖',
      title: 'AI-Powered Learning',
      desc: 'GenAI integrated curriculum for future-ready skills',
      benefits: ['Smart recommendations', '24/7 AI doubt support', 'Adaptive learning'],
    },
    {
      icon: '🚀',
      title: 'Real Project Building',
      desc: '15+ industry projects you can showcase',
      benefits: ['Portfolio building', 'Real-world problems', 'Client experience'],
    },
    {
      icon: '🏅',
      title: 'IIT Certifications',
      desc: 'Recognized credentials from top institutes',
      benefits: ['Employer trusted', 'Career advancement', 'Global recognition'],
    },
    {
      icon: '🌍',
      title: 'Global Community',
      desc: '100K+ students learning together worldwide',
      benefits: ['Peer network', 'Internship opportunities', '10X Club exclusive'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" ref={ref} className="py-20 bg-gradient-to-br from-[#0f0f23] via-gray-900 to-[#1a1a2e] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ✨ Why Choose Coding Ninjas?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            India's #1 coding education platform trusted by 100K+ students
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative bg-gray-800/50 backdrop-blur-lg border border-gray-700 group-hover:border-green-500/30 rounded-xl p-6 transition-all h-full">
                {/* Icon */}
                <motion.div
                  className="text-5xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  {reason.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4">{reason.desc}</p>

                {/* Benefits */}
                <div className="space-y-2">
                  {reason.benefits.map((benefit, bidx) => (
                    <motion.div
                      key={bidx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.2 + bidx * 0.1 }}
                      className="flex items-center gap-2 text-gray-300 text-sm"
                    >
                      <span className="text-green-400">✓</span>
                      {benefit}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-12 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Career?
          </h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join 100K+ successful graduates who've landed jobs at top companies
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all group"
          >
            Explore Courses Now
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
