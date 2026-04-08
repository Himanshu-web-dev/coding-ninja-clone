import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const LearningFeatures = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Code Editor',
      desc: 'Write, test, and debug code with intelligent suggestions and real-time assistance',
      benefits: ['Auto-completion', 'Error Detection', 'Code Optimization', 'Instant Feedback'],
    },
    {
      icon: '🆘',
      title: '24/7 Doubt Support',
      desc: 'Get instant help from teaching assistants and Ninja AI whenever you get stuck',
      benefits: ['Instant Response', 'AI Assistance', 'Human Mentors', 'Community Forum'],
    },
    {
      icon: '💼',
      title: 'Interview Preparation',
      desc: 'Practice with AI-powered mock interviews, refine resume, and get detailed feedback',
      benefits: ['Mock Interviews', 'Resume Review', 'AI Feedback', 'Interview Tips'],
    },
  ];

  const learningTools = [
    {
      title: 'Live Coding Sessions',
      desc: 'Real-time interactive classes with live doubt solving',
      icon: '🎥',
    },
    {
      title: 'Code Playgrounds',
      desc: 'Run code instantly without setup - learn by doing',
      icon: '▶️',
    },
    {
      title: 'AI Mentor',
      desc: 'Personalized AI recommendations based on your progress',
      icon: '🧠',
    },
    {
      title: 'Progress Tracking',
      desc: 'Detailed analytics on your learning journey',
      icon: '📊',
    },
    {
      title: 'Peer Network',
      desc: 'Connect with fellow learners globally',
      icon: '🌐',
    },
    {
      title: 'Certified Instructors',
      desc: 'Learn from industry experts with 5+ years experience',
      icon: '👨‍🏫',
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section ref={ref} className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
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
            📚 Step into the Next Generation of Learning
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Experience cutting-edge learning tools powered by AI, designed to accelerate your growth
          </p>
        </motion.div>

        {/* Main Features */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-red-500/0 group-hover:from-orange-500/10 group-hover:to-red-500/10 rounded-2xl blur transition-all"></div>
              <div className="relative bg-gray-800/50 backdrop-blur-lg border border-gray-700 group-hover:border-orange-500/50 rounded-2xl p-8 transition-all">
                {/* Icon */}
                <motion.div
                  className="text-5xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  {feature.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 mb-6">{feature.desc}</p>

                {/* Benefits */}
                <div className="space-y-2">
                  {feature.benefits.map((benefit, bidx) => (
                    <motion.div
                      key={bidx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.2 + bidx * 0.1 }}
                      className="flex items-center gap-2 text-gray-300"
                    >
                      <span className="text-orange-400">✓</span>
                      <span>{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Learning Tools Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-10">Everything You Need to Succeed</h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {learningTools.map((tool, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-orange-500/30 transition-all"
              >
                <div className="text-4xl mb-3">{tool.icon}</div>
                <h4 className="text-lg font-bold text-white mb-2">{tool.title}</h4>
                <p className="text-gray-400 text-sm">{tool.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: 'Live Classes', value: '1000+' },
              { label: 'Expert Instructors', value: '50+' },
              { label: 'Doubt Resolution', value: '<2min' },
              { label: 'Success Rate', value: '95%' },
            ].map((stat, idx) => (
              <div key={idx}>
                <motion.p
                  className="text-3xl md:text-4xl font-bold text-orange-400"
                  whileInView={{ scale: [1, 1.2, 1] }}
                  transition={{ delay: idx * 0.1 }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-gray-300 text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LearningFeatures;
