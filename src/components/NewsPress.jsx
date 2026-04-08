import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiExternalLink } from 'react-icons/fi';

const NewsPress = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const news = [
    {
      title: 'Coding Ninjas x InfoEdge Partnership',
      desc: 'Subsidiary acquisition with Naukri.com integration for seamless job placement',
      source: 'Business Times',
      date: 'Jan 2025',
      icon: '📰',
      color: 'from-blue-500/20 to-cyan-500/20',
      tag: 'Partnership',
    },
    {
      title: 'GenAI Bootcamp: Upskilling 100K+ Students',
      desc: '2.2x Average Salary Increase for Graduates Using AI Integration',
      source: 'CXO Today',
      date: 'Dec 2024',
      icon: '🚀',
      color: 'from-orange-500/20 to-red-500/20',
      tag: 'Achievement',
    },
    {
      title: 'Tech Grads Sign Up for Bootcamps',
      desc: 'Young Professionals Embrace Continuous Upskilling in Age of AI',
      source: 'Economic Times',
      date: 'Nov 2024',
      icon: '📚',
      color: 'from-green-500/20 to-emerald-500/20',
      tag: 'Trend',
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
    <section ref={ref} className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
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
            📰 In The News
          </h2>
          <p className="text-gray-400 text-lg">
            Recognized by leading media and trusted by industry leaders
          </p>
        </motion.div>

        {/* News Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {news.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              whileHover={{ y: -8 }}
              className={`group relative bg-gradient-to-br ${item.color} border border-gray-700 group-hover:border-gray-600 rounded-xl p-6 overflow-hidden transition-all cursor-pointer`}
            >
              {/* Animated background gradient on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100"
                animate={hoveredIdx === idx ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4 }}
                style={{ pointerEvents: 'none' }}
              ></motion.div>

              <div className="relative z-10">
                {/* Icon & Tag */}
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    className="text-3xl"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {item.icon}
                  </motion.div>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={hoveredIdx === idx ? { opacity: 1, scale: 1 } : {}}
                    className="px-3 py-1 bg-orange-500/30 text-orange-300 text-xs font-bold rounded-full"
                  >
                    {item.tag}
                  </motion.span>
                </div>

                {/* Title */}
                <motion.h3
                  className="text-lx font-bold text-white mb-2 line-clamp-2 group-hover:text-orange-400 transition-colors"
                  animate={hoveredIdx === idx ? { x: 4 } : { x: 0 }}
                >
                  {item.title}
                </motion.h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.desc}</p>

                {/* Footer */}
                <motion.div
                  className="flex items-center justify-between text-xs text-gray-500"
                  animate={hoveredIdx === idx ? { opacity: 1 } : { opacity: 1 }}
                >
                  <div>
                    <p className="font-semibold text-gray-400">{item.source}</p>
                    <p>{item.date}</p>
                  </div>
                  <motion.div
                    animate={hoveredIdx === idx ? { x: 4, opacity: 1 } : { x: -4, opacity: 0.5 }}
                    className="text-gray-400"
                  >
                    <FiExternalLink size={18} />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all group"
          >
            View All Press Releases
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsPress;
