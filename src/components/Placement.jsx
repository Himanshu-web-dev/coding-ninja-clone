import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Placement = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const placementStats = [
    { label: 'Students Placed', value: '5000+', color: 'from-green-400 to-emerald-600' },
    { label: 'Average Salary Hike', value: '2.2x', color: 'from-blue-400 to-cyan-600' },
    { label: 'Job Offers Rate', value: '95%', color: 'from-orange-400 to-red-600' },
    { label: 'Top Companies', value: '500+', color: 'from-purple-400 to-pink-600' },
  ];

  const companies = [
    { name: 'Google', icon: '🔍' },
    { name: 'Microsoft', icon: '💻' },
    { name: 'Amazon', icon: '📦' },
    { name: 'Flipkart', icon: '🛒' },
    { name: 'Accenture', icon: '🎯' },
    { name: 'TCS', icon: '🏢' },
    { name: 'Infosys', icon: '📊' },
    { name: 'Deloitte', icon: '📈' },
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
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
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
            🎓 9+ Years of Success Stories
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transforming careers with industry-leading placement rates and meaningful salary growth
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {placementStats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-800 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className={`relative bg-gradient-to-br ${stat.color} rounded-xl p-6 text-white`}>
                <p className="text-sm font-semibold opacity-90 mb-2">{stat.label}</p>
                <p className="text-5xl font-bold mb-1">{stat.value}</p>
                <div className="h-1 w-12 bg-white/30 rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Hiring Partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-10">
            Our Top Hiring Partners
          </h3>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {companies.map((company, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center justify-center p-6 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors cursor-pointer group"
              >
                <motion.div
                  className="text-5xl mb-2 group-hover:scale-110 transition-transform"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {company.icon}
                </motion.div>
                <p className="text-gray-300 font-semibold text-center">{company.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Key Offerings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { title: '400+ Live Jobs', desc: 'New opportunities added every day' },
            { title: '1:1 Mentorship', desc: 'Guidance from industry experts' },
            { title: 'Interview Prep', desc: 'AI-powered mock interviews' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-lg p-6 text-center"
            >
              <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Placement;
