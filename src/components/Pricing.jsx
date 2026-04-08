import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCheck, FiX } from 'react-icons/fi';

const Pricing = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for beginners',
      price: isYearly ? 129000 : 12999,
      duration: isYearly ? '/year' : '/month',
      popular: false,
      features: [
        'Access to all courses',
        'Lifetime course updates',
        'Certificate of completion',
        'Email support',
        'Learning community access',
      ],
      missingFeatures: ['1:1 mentorship', 'Job guarantee', 'Mock interviews'],
      icon: '🌟',
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      name: 'Professional',
      description: 'Most popular - Job ready',
      price: isYearly ? 249000 : 24999,
      duration: isYearly ? '/year' : '/month',
      popular: true,
      features: [
        'All Starter features',
        '1:1 Mentorship (1hr/week)',
        '95% job placement guarantee',
        'AI mock interviews',
        'Resume optimization',
        'Priority support',
        'Job board access',
      ],
      missingFeatures: [],
      icon: '🚀',
      color: 'from-orange-500/20 to-red-500/20',
    },
    {
      name: 'Enterprise',
      description: 'For serious learners',
      price: isYearly ? 499000 : 49999,
      duration: isYearly ? '/year' : '/month',
      popular: false,
      features: [
        'All Professional features',
        '1:1 Mentorship (2x/week)',
        'Career coaching',
        'Unlimited mock interviews',
        'LinkedIn profile boost',
        'GitHub portfolio building',
        'Guaranteed internship',
        '24/7 support',
      ],
      missingFeatures: [],
      icon: '👑',
      color: 'from-purple-500/20 to-pink-500/20',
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

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="pricing" ref={ref} className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 -right-96 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-96 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            💰 Simple, Transparent Pricing
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Choose the plan that fits your goals
          </p>

          {/* Toggle Switch */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-lg font-semibold ${!isYearly ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <motion.button
              onClick={() => setIsYearly(!isYearly)}
              animate={{
                backgroundColor: isYearly ? 'rgb(249, 115, 22)' : 'rgb(107, 114, 128)',
              }}
              transition={{ duration: 0.3 }}
              className="relative inline-flex h-8 w-14 items-center rounded-full transition-colors"
            >
              <motion.span
                animate={{ x: isYearly ? 28 : 4 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="h-6 w-6 bg-white rounded-full shadow-lg"
              />
            </motion.button>
            <span className={`text-lg font-semibold ${isYearly ? 'text-white' : 'text-gray-400'}`}>
              Yearly <span className="text-green-400 text-sm">(Save 20%)</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Glow Effect */}
              {plan.popular && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                ></motion.div>
              )}

              <div
                className={`relative bg-gradient-to-br ${plan.color} border ${
                  plan.popular ? 'border-orange-500/50' : 'border-gray-700'
                } group-hover:border-orange-500/50 rounded-2xl p-8 transition-all h-full flex flex-col`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full"
                  >
                    ⭐ MOST POPULAR
                  </motion.div>
                )}

                {/* Icon */}
                <motion.div className="text-5xl mb-4">{plan.icon}</motion.div>

                {/* Name & Description */}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <motion.div
                  key={`price-${idx}-${isYearly}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="mb-6"
                >
                  <div className="text-5xl font-bold text-white">
                    {formatPrice(plan.price)}
                  </div>
                  <p className="text-gray-400 text-sm">{plan.duration}</p>
                </motion.div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 rounded-lg font-bold mb-6 transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/50 hover:shadow-orange-500/70'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  Start Learning
                </motion.button>

                {/* Features */}
                <div className="space-y-3 flex-1">
                  {plan.features.map((feature, fidx) => (
                    <motion.div
                      key={fidx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: fidx * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        className="text-green-400"
                      >
                        <FiCheck size={20} />
                      </motion.div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </motion.div>
                  ))}

                  {plan.missingFeatures.length > 0 && (
                    <>
                      {plan.missingFeatures.map((feature, fidx) => (
                        <motion.div
                          key={`missing-${fidx}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: (plan.features.length + fidx) * 0.05 }}
                          className="flex items-center gap-3 opacity-50"
                        >
                          <FiX size={20} className="text-gray-600" />
                          <span className="text-gray-500 text-sm line-through">{feature}</span>
                        </motion.div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="text-center bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl p-8"
        >
          <p className="text-white text-lg font-semibold">
            ✅ 100% Money-Back Guarantee • Lifetime Access • Cancel Anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
