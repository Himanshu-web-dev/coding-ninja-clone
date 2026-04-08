import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight } from 'react-icons/fi';

const RealProjects = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [selectedIdx, setSelectedIdx] = useState(0);

  const projects = [
    {
      title: 'Healthcare Analytics',
      subtitle: 'US Hospital Demographics',
      desc: 'Analyze patient data, costs & outcomes using real healthcare datasets',
      skills: ['SQL', 'Python', 'Data Viz', 'Statistics'],
      emoji: '🏥',
      color: 'from-red-500/20 to-pink-500/20',
    },
    {
      title: 'Financial Analytics',
      subtitle: 'Credit Risk Analysis',
      desc: 'Build GenAI-driven models to predict loan defaults & assess risk',
      skills: ['ML', 'GenAI', 'Financial Data', 'Prediction'],
      emoji: '💳',
      color: 'from-green-500/20 to-emerald-500/20',
    },
    {
      title: 'Nutrition Analytics',
      subtitle: 'Meal Plan Optimization',
      desc: 'Create data-driven meal plans optimizing nutrition, cost & consumption',
      skills: ['Data Science', 'Optimization', 'Analytics', 'Python'],
      emoji: '🍽️',
      color: 'from-yellow-500/20 to-orange-500/20',
    },
    {
      title: 'Sports Analytics',
      subtitle: 'Pro Kabaddi Performance',
      desc: 'Leverage match & player data to analyze Pro Kabaddi strategies',
      skills: ['StatsBomb', 'Analytics', 'Python', 'Visualization'],
      emoji: '🏆',
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      title: 'Retail Analytics',
      subtitle: 'Sales Growth Strategy',
      desc: 'Use SQL-based analytics to drive sales growth and customer retention',
      skills: ['SQL', 'Analytics', 'Business Intel', 'Reporting'],
      emoji: '🛍️',
      color: 'from-purple-500/20 to-pink-500/20',
    },
    {
      title: 'AI Integration',
      subtitle: 'Multi-Agent Systems',
      desc: 'Build intelligent systems combining multiple AI agents for complex tasks',
      skills: ['GenAI', 'LLMs', 'Multi-Agent', 'Orchestration'],
      emoji: '🤖',
      color: 'from-indigo-500/20 to-blue-500/20',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-[#0f0f23] via-gray-900 to-[#1a1a2e] relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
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
            🚀 Build Real-World Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Learn by doing. Work on industry-relevant projects that build your portfolio
          </p>
        </motion.div>

        {/* Projects Grid with Featured */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
        >
          {/* Featured Project */}
          <motion.div
            layoutId="featured"
            className={`lg:col-span-2 bg-gradient-to-br ${projects[selectedIdx].color} border border-gray-700 rounded-2xl p-8 relative overflow-hidden group cursor-pointer`}
            onClick={() => setSelectedIdx(selectedIdx)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              key={`featured-${selectedIdx}`}
              className="relative z-10"
            >
              <div className="text-6xl mb-4">{projects[selectedIdx].emoji}</div>
              <h3 className="text-3xl font-bold text-white mb-2">{projects[selectedIdx].title}</h3>
              <p className="text-gray-200 text-lg mb-4">{projects[selectedIdx].subtitle}</p>
              <p className="text-gray-300 mb-6">{projects[selectedIdx].desc}</p>
              <div className="flex flex-wrap gap-2">
                {projects[selectedIdx].skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.1 }}
                    className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white text-sm font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Hover badge */}
            <motion.div
              className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold"
              whileHover={{ scale: 1.1 }}
            >
              Featured ✨
            </motion.div>
          </motion.div>

          {/* Project List */}
          <motion.div
            variants={containerVariants}
            className="space-y-3 max-h-96 overflow-y-auto pr-2"
          >
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                onClick={() => setSelectedIdx(idx)}
                className={`p-4 rounded-lg cursor-pointer transition-all border ${
                  selectedIdx === idx
                    ? 'bg-orange-500/20 border-orange-500 shadow-lg shadow-orange-500/20'
                    : 'bg-gray-800/50 border-gray-700 hover:bg-gray-800'
                }`}
                whileHover={{ x: 8 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{project.emoji}</span>
                  <div>
                    <p className="font-bold text-white">{project.title}</p>
                    <p className="text-sm text-gray-400">{project.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all group"
          >
            Start Building Projects
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
          <p className="text-gray-400 text-sm mt-4">
            ✓ 15+ Industry-ready Projects • 100+ Hours Hands-on • Real Client Problems
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default RealProjects;
