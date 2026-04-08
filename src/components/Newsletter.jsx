import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiCheck, FiAlertCircle } from 'react-icons/fi';

const Newsletter = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');

  const validateEmail = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setStatus('error');
      setMessage('Please enter your email');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setMessage('Please enter a valid email');
      return;
    }

    setStatus('loading');
    setMessage('');

    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setMessage('Welcome! Check your email for exclusive offers.');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-[#1a1a2e] via-gray-900 to-[#0f0f23] relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-1/3 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        ></motion.div>
        <motion.div
          className="absolute bottom-0 left-1/3 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        ></motion.div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-4">
            🚀 Stay Updated
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto"
          >
            Get exclusive updates on new courses, scholarships, job opportunities, and career tips delivered to your inbox
          </motion.p>

          {/* Newsletter Form */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="relative max-w-2xl mx-auto"
          >
            {/* Input Container */}
            <div className="relative flex gap-3">
              <motion.div
                className="flex-1 relative"
                animate={{
                  boxShadow:
                    status === 'error'
                      ? '0 0 30px rgba(239, 68, 68, 0.3)'
                      : status === 'success'
                      ? '0 0 30px rgba(34, 197, 94, 0.3)'
                      : 'none',
                }}
              >
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
                <motion.input
                  type="email"
                  value={email}
                  onChange={validateEmail}
                  placeholder="Enter your email address"
                  className={`w-full pl-12 pr-4 py-4 bg-gray-800/50 backdrop-blur-lg border rounded-lg focus:outline-none transition-all ${
                    status === 'error'
                      ? 'border-red-500 focus:ring-2 focus:ring-red-500/50'
                      : status === 'success'
                      ? 'border-green-500 focus:ring-2 focus:ring-green-500/50'
                      : 'border-gray-700 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20'
                  } text-white placeholder-gray-500 text-lg`}
                />

                {/* Status Icons */}
                {status === 'error' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500"
                  >
                    <FiAlertCircle size={24} />
                  </motion.div>
                )}
                {status === 'success' && (
                  <motion.div
                    initial={{ scale: 0, rotate: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500"
                  >
                    <FiCheck size={24} />
                  </motion.div>
                )}
              </motion.div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={status === 'loading'}
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-orange-500/50 disabled:opacity-70 transition-all whitespace-nowrap"
              >
                {status === 'loading' ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="inline-block"
                  >
                    ⚙️
                  </motion.div>
                ) : (
                  'Subscribe'
                )}
              </motion.button>
            </div>

            {/* Status Messages */}
            <AnimatePresence>
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-3 text-red-400 text-sm font-medium flex items-center gap-2"
                >
                  <FiAlertCircle size={16} />
                  {message}
                </motion.div>
              )}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-3 text-green-400 text-sm font-medium flex items-center gap-2"
                >
                  <FiCheck size={16} />
                  {message}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>

          {/* Benefits */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap justify-center gap-6 text-gray-400 text-sm"
          >
            {['✓ No spam', '✓ Unsubscribe anytime', '✓ Exclusive deals'].map((benefit, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 + idx * 0.1 }}
              >
                {benefit}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
