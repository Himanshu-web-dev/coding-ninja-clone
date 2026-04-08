import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiPlay, FiX } from 'react-icons/fi';

const EnhancedTestimonials = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [expandedIdx, setExpandedIdx] = useState(null);

  const testimonials = [
    {
      name: 'Vaibhav Dubey',
      role: 'SMTS at Salesforce',
      company: 'Salesforce',
      rating: 5,
      text: 'The GenAI program at Coding Ninjas elevated my understanding from fundamentals to advanced mastery. They don\'t merely teach technology; they instil a lasting passion and intellectual confidence.',
      image: '📊',
      videoId: 'vaibhav-dubey',
      salary: '₹15 LPA',
      duration: '6 months',
    },
    {
      name: 'Shivani Sharma',
      role: 'Senior Developer at Google',
      company: 'Google',
      rating: 5,
      text: 'Coding Ninjas transformed my career perspective. The practical projects and 1-on-1 mentorship made all the difference. I landed my dream job at Google after completing the bootcamp.',
      image: '💻',
      videoId: 'shivani-sharma',
      salary: '₹25 LPA',
      duration: '4 months before placement',
    },
    {
      name: 'Simran Kaur',
      role: 'Data Analyst at Amazon',
      company: 'Amazon',
      rating: 5,
      text: 'The Data Analytics program was comprehensive and industry-focused. The live classes and doubt support made learning seamless. Best investment for my career growth!',
      image: '📈',
      videoId: 'simran-kaur',
      salary: '₹18 LPA',
      duration: '6 months',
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

  const StarRating = ({ rating }) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-600'}`}
        >
          ★
        </motion.span>
      ))}
    </div>
  );

  return (
    <section ref={ref} className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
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
            ⭐ Success Stories from Our Graduates
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Hear directly from students who transformed their careers with Coding Ninjas
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-red-500/0 group-hover:from-orange-500/10 group-hover:to-red-500/10 rounded-2xl blur transition-all"></div>

              <div className="relative bg-gray-800/50 backdrop-blur-lg border border-gray-700 group-hover:border-orange-500/50 rounded-2xl p-6 overflow-hidden transition-all h-full flex flex-col">
                {/* Video Play Button Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  onClick={() => setExpandedIdx(idx)}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20 rounded-2xl"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 bg-orange-500 rounded-full shadow-lg shadow-orange-500/50"
                  >
                    <FiPlay className="text-white" size={32} fill="currentColor" />
                  </motion.button>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                  className="text-6xl mb-4 text-center"
                  whileHover={{ scale: 1.1 }}
                >
                  {testimonial.image}
                </motion.div>

                {/* Rating */}
                <div className="mb-4">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Testimonial Text */}
                <motion.p className="text-gray-300 mb-4 flex-1 text-sm leading-relaxed">
                  "{testimonial.text}"
                </motion.p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4 py-3 border-t border-gray-700">
                  <div>
                    <p className="text-xs text-gray-500">Salary</p>
                    <p className="text-sm font-bold text-orange-400">{testimonial.salary}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Time to Job</p>
                    <p className="text-sm font-bold text-orange-400">{testimonial.duration}</p>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold"
                    whileHover={{ scale: 1.1 }}
                  >
                    {testimonial.name.charAt(0)}
                  </motion.div>
                  <div>
                    <p className="font-bold text-white text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                  </div>
                </div>

                {/* Company Badge */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-3 inline-block px-3 py-1 bg-orange-500/20 border border-orange-500/30 rounded-full text-xs text-orange-300 font-semibold"
                >
                  @ {testimonial.company}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-orange-500/50 transition-all"
          >
            View All Success Stories →
          </motion.button>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {expandedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedIdx(null)}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-gray-900"
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setExpandedIdx(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-orange-500 rounded-full hover:bg-orange-600 transition-colors"
              >
                <FiX className="text-white" size={24} />
              </motion.button>

              {/* Video Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex flex-col items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  🎥
                </motion.div>
                <p className="text-white text-xl font-bold mb-2">
                  {testimonials[expandedIdx]?.name} Success Story
                </p>
                <p className="text-gray-400 text-center px-4">
                  Video: How I got placed at {testimonials[expandedIdx]?.company}
                </p>
              </div>

              {/* Testimonial Preview */}
              <div className="p-6 bg-gray-800/50">
                <p className="text-gray-300 mb-4">"{testimonials[expandedIdx]?.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">{testimonials[expandedIdx]?.name}</p>
                    <p className="text-sm text-gray-400">{testimonials[expandedIdx]?.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-orange-400 font-bold">{testimonials[expandedIdx]?.salary}</p>
                    <p className="text-xs text-gray-400">{testimonials[expandedIdx]?.duration}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EnhancedTestimonials;
