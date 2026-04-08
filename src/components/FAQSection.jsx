import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiChevronDown, FiCheck } from 'react-icons/fi';

const FAQSection = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'Are the courses beginner-friendly?',
      a: 'Yes! Our courses are designed for absolute beginners with no prior experience. We start from fundamentals and progress gradually. Expert instructors guide you through every step with live doubt support available 24/7.',
      icon: '🎓',
    },
    {
      q: 'What is the refund policy?',
      a: 'We provide a 100% money-back guarantee within 7 days of purchase if you\'re not satisfied. No questions asked. We\'re confident you\'ll love our courses, but your satisfaction is our priority.',
      icon: '💰',
    },
    {
      q: 'Do you provide placement assistance?',
      a: 'Absolutely! We have partnerships with 500+ companies including Google, Microsoft, Amazon, and Flipkart. Our placement team provides resume reviews, interview prep, and direct job opportunities. 95% of our graduates are placed.',
      icon: '💼',
    },
    {
      q: 'How long does it take to complete a course?',
      a: 'Most courses take 4-9 months depending on your pace and the course level. You get lifetime access to all course materials, so you can learn at your own speed without time pressure.',
      icon: '⏱️',
    },
    {
      q: 'Will I get a certificate?',
      a: 'Yes! You\'ll receive recognized certifications upon completion. Many courses offer IIT certifications in partnership with Indian Institutes of Technology. These credentials are highly valued by employers.',
      icon: '🏆',
    },
    {
      q: 'Is there a free trial available?',
      a: 'Yes! We offer free webinars and sample course modules so you can experience our teaching style before committing. Book a free consultation with our career counselors to find the right course for you.',
      icon: '🎁',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section ref={ref} className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ❓ Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know about our courses and programs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-4"
        >
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all"
            >
              <motion.button
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full p-6 flex items-center justify-between hover:bg-gray-800/80 transition-colors group"
              >
                <div className="flex items-center gap-4 text-left">
                  <motion.span
                    className="text-2xl"
                    animate={openIdx === idx ? { scale: 1.2, rotate: 10 } : {}}
                  >
                    {faq.icon}
                  </motion.span>
                  <span className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                    {faq.q}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: openIdx === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-purple-400 flex-shrink-0"
                >
                  <FiChevronDown size={24} />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-gray-700 pt-4">
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 leading-relaxed"
                      >
                        {faq.a}
                      </motion.p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Still Have Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-8 text-center"
        >
          <p className="text-white font-semibold mb-4">Still have questions?</p>
          <p className="text-gray-400 mb-6">
            Our support team is always ready to help. Get in touch for a personalized consultation.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-all"
          >
            Start Free Consultation →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
