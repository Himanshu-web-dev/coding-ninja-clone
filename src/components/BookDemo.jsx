import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const BookDemo = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: 'beginner',
    interest: 'web-dev',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="contact" ref={ref} className="py-20 bg-gradient-to-br from-gray-900 to-[#0f0f23] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-4">
              🎯 Book Your Free Demo
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 text-lg mb-8">
              Get personalized course recommendations and career guidance from our experts
            </motion.p>

            {/* Benefits List */}
            <div className="space-y-4">
              {[
                '30-minute 1:1 session with career counselor',
                'Personalized course recommendation',
                '₹5000 worth of free course access',
                'Exclusive scholarship information',
              ].map((benefit, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex items-start gap-3"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="mt-1 text-green-400 flex-shrink-0"
                  >
                    <FiCheck size={24} />
                  </motion.div>
                  <p className="text-gray-300">{benefit}</p>
                </motion.div>
              ))}
            </div>

            {/* Social Proof */}
            <motion.div variants={itemVariants} className="mt-8 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-green-300 font-semibold">
                ✅ 50,000+ students have booked demos
              </p>
              <p className="text-gray-400 text-sm mt-1">Join them and start your journey today</p>
            </motion.div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.6 }}
                  className="text-6xl mb-4"
                >
                  ✨
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Demo Booked!</h3>
                <p className="text-gray-400 text-center">
                  Check your email for confirmation. Our team will contact you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Full Name *</label>
                  <motion.input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    whileFocus={{ scale: 1.02 }}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                    placeholder="Himan Sharma"
                  />
                </motion.div>

                {/* Email */}
                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Email *</label>
                  <motion.input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    whileFocus={{ scale: 1.02 }}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                    placeholder="you@example.com"
                  />
                </motion.div>

                {/* Phone */}
                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Phone *</label>
                  <motion.input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    whileFocus={{ scale: 1.02 }}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </motion.div>

                {/* Experience Level */}
                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Experience Level</label>
                  <motion.select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    whileFocus={{ scale: 1.02 }}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  >
                    <option value="beginner">Beginner - No experience</option>
                    <option value="intermediate">Intermediate - 1-2 years</option>
                    <option value="advanced">Advanced - 3+ years</option>
                  </motion.select>
                </motion.div>

                {/* Interest Area */}
                <motion.div variants={itemVariants}>
                  <label className="block text-white font-semibold mb-2">Interest Area</label>
                  <motion.select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    whileFocus={{ scale: 1.02 }}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  >
                    <option value="web-dev">Web Development</option>
                    <option value="data-science">Data Science</option>
                    <option value="mobile-dev">Mobile Development</option>
                    <option value="dsa">DSA & Interviews</option>
                    <option value="ai-ml">AI/ML</option>
                  </motion.select>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2 group"
                >
                  Book Your Free Demo
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>

                {/* Disclaimer */}
                <motion.p variants={itemVariants} className="text-xs text-gray-500 text-center">
                  We respect your privacy. You'll receive 0 spam emails, guaranteed.
                </motion.p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookDemo;
