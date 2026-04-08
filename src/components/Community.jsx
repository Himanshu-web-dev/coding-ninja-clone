import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Community = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [selectedTab, setSelectedTab] = useState('talks');

  const communityFeatures = [
    {
      id: 'talks',
      icon: '🎤',
      title: 'Weekly CXO Talks',
      desc: 'Direct interaction with industry leaders and executives',
      items: [
        'Head of Analytics at Fortune 500 companies',
        'C-Level executives sharing growth strategies',
        'Startup founders & entrepreneurs',
        'Live Q&A sessions every Thursday',
      ],
    },
    {
      id: 'events',
      icon: '🎉',
      title: 'Workshops & Hackathons',
      desc: 'Compete, learn, and network with peers',
      items: [
        'Monthly hackathons with prizes',
        'Skill-building workshops',
        'Networking events',
        'Career fairs with hiring partners',
      ],
    },
    {
      id: 'network',
      icon: '🌐',
      title: 'Peer Network',
      desc: 'Connect with a global community of learners',
      items: [
        '10,000+ active members worldwide',
        'Study groups & project collaborations',
        'Mentorship pairings',
        'Alumni success stories',
      ],
    },
    {
      id: 'resources',
      icon: '📖',
      title: 'Exclusive Resources',
      desc: 'Premium content available only to members',
      items: [
        'Interview preparation guides',
        'Resume building templates',
        'Code snippets library',
        'Insider job market trends',
      ],
    },
  ];

  const topLeaders = [
    { name: 'Dhiraj Naik', title: 'Head of Analytics', company: 'Goldman Sachs', emoji: '📊' },
    { name: 'Deepak Chandani', title: 'Chief Data Officer', company: 'Microsoft', emoji: '💻' },
    { name: 'Arjun Malhotra', title: 'Co-Founder', company: 'TechStartup Inc', emoji: '🚀' },
    { name: 'Shalini Goyal', title: 'VP Engineering', company: 'Amazon', emoji: '📦' },
    { name: 'Paul Hunkin', title: 'Founder & CEO', company: 'CloudTech', emoji: '☁️' },
    { name: 'Shivam Chauhan', title: 'CTO', company: 'AI Labs', emoji: '🤖' },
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
    <section ref={ref} className="py-20 bg-gradient-to-br from-[#1a1a2e] via-gray-900 to-[#0f0f23] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/2 right-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-semibold">
              ✨ EXCLUSIVE COMMUNITY
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            🚀 10X Club - Elite Community
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Join INDIA's most exclusive tech community. Network with top achievers, industry leaders, and build lifelong professional relationships
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {communityFeatures.map((feature) => (
            <motion.button
              key={feature.id}
              onClick={() => setSelectedTab(feature.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedTab === feature.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {feature.icon} {feature.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          key={selectedTab}
          className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-8 md:p-12 mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                className="text-3xl font-bold text-white mb-4"
              >
                {communityFeatures.find((f) => f.id === selectedTab)?.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 }}
                className="text-gray-400 text-lg mb-6"
              >
                {communityFeatures.find((f) => f.id === selectedTab)?.desc}
              </motion.p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="space-y-3"
            >
              {communityFeatures
                .find((f) => f.id === selectedTab)
                ?.items.map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex items-start gap-3 p-3 bg-white/5 rounded-lg"
                  >
                    <span className="text-purple-400 text-xl mt-1">✓</span>
                    <span className="text-gray-300">{item}</span>
                  </motion.div>
                ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Top Leaders Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-10">
            Learn from Industry Leaders
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {topLeaders.map((leader, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 group-hover:border-purple-500/50 rounded-xl p-6 text-center transition-all"
              >
                <motion.div
                  className="text-5xl mb-3 group-hover:scale-125 transition-transform"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {leader.emoji}
                </motion.div>
                <h4 className="font-bold text-white mb-1">{leader.name}</h4>
                <p className="text-purple-400 text-sm mb-1">{leader.title}</p>
                <p className="text-gray-400 text-xs">{leader.company}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Join 10X Club Now ✨
          </motion.button>
          <p className="text-gray-400 text-sm mt-4">
            Limited spots available • Get exclusive perks • Network with top 1%
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Community;
