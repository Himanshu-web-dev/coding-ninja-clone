import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Certifications = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const certifications = [
    { icon: '🏛️', title: 'NSDC Certified', desc: 'National Skill Development Corporation Approved', year: '2020' },
    { icon: '🎓', title: 'IIT Partnerships', desc: 'Recognized by Top Indian Institutes of Technology', year: '2021' },
    { icon: '💼', title: 'ISO Compliant', desc: 'Industry-standard quality assurance framework', year: '2022' },
    { icon: '🌍', title: 'Global Trusted', desc: 'Serving 100,000+ students worldwide', year: '2025' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-900 to-[#0f0f23] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/2 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            🏆 Recognized, Trusted, Accredited
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We've earned the trust of industry leaders and regulatory bodies
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 group-hover:border-green-500/50 rounded-xl p-6 text-center transition-all"
            >
              <motion.div
                className="text-5xl mb-4 group-hover:scale-125 transition-transform"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {cert.icon}
              </motion.div>
              <h3 className="text-lg font-bold text-white mb-2">{cert.title}</h3>
              <p className="text-gray-400 text-sm mb-3">{cert.desc}</p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: idx * 0.1 }}
                className="inline-block px-3 py-1 bg-green-500/20 text-green-300 text-xs font-semibold rounded-full"
              >
                Since {cert.year}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { label: '100% Money-Back Guarantee', value: 'No Questions Asked' },
              { label: 'Lifetime Course Access', value: 'Learn at Your Pace' },
              { label: '24/7 Student Support', value: 'Always Here to Help' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + idx * 0.1 }}
              >
                <p className="text-green-400 font-bold text-lg mb-1">{item.label}</p>
                <p className="text-gray-400">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
