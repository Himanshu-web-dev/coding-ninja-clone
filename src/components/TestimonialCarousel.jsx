import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const TestimonialCarousel = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const testimonials = [
    {
      name: 'Vaibhav Dubey',
      role: 'SMTS at Salesforce',
      salary: '₹22 LPA',
      time: '4 months',
      quote: 'The GenAI program elevated my understanding to advanced mastery. Best career investment!',
      emoji: '📊',
    },
    {
      name: 'Shivani Sharma',
      role: 'Sr. Dev at Google',
      salary: '₹28 LPA',
      time: '6 months',
      quote: 'Practical projects + mentorship = Dream job. Coding Ninjas delivered everything!',
      emoji: '💻',
    },
    {
      name: 'Simran Kaur',
      role: 'Data Analyst at Amazon',
      salary: '₹18 LPA',
      time: '5 months',
      quote: 'Comprehensive, industry-focused, and so supportive. Best learning experience!',
      emoji: '📈',
    },
    {
      name: 'Arjun Singh',
      role: 'Backend Dev at Microsoft',
      salary: '₹25 LPA',
      time: '7 months',
      quote: 'From beginner to job-ready. The curriculum is perfectly designed for industry needs.',
      emoji: '🚀',
    },
  ];

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIdx((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay, testimonials.length]);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIdx((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
    setAutoPlay(false);
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  return (
    <div className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ⭐ Student Success Stories
          </h2>
          <p className="text-gray-400 text-lg">Real stories from graduates making an impact</p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-8 md:p-12 min-h-96"
          onMouseEnter={() => setAutoPlay(false)}
          onMouseLeave={() => setAutoPlay(true)}
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIdx}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute inset-0 p-8 md:p-12 flex flex-col items-center justify-center"
            >
              {/* Quote Icon */}
              <motion.div
                className="text-6xl mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {testimonials[currentIdx].emoji}
              </motion.div>

              {/* Quote */}
              <motion.p
                className="text-2xl md:text-3xl font-bold text-white text-center mb-8 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                "{testimonials[currentIdx].quote}"
              </motion.p>

              {/* Author Info */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-xl font-bold text-white">
                  {testimonials[currentIdx].name}
                </p>
                <p className="text-purple-300 mb-3">{testimonials[currentIdx].role}</p>

                {/* Metrics */}
                <div className="flex justify-center gap-8">
                  <div>
                    <p className="text-lg font-bold text-green-400">
                      {testimonials[currentIdx].salary}
                    </p>
                    <p className="text-xs text-gray-400">Salary</p>
                  </div>
                  <div className="w-px bg-gray-600"></div>
                  <div>
                    <p className="text-lg font-bold text-green-400">
                      {testimonials[currentIdx].time}
                    </p>
                    <p className="text-xs text-gray-400">Time to Job</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full z-20 transition-colors"
          >
            <FiChevronLeft size={24} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full z-20 transition-colors"
          >
            <FiChevronRight size={24} />
          </motion.button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {testimonials.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIdx ? 1 : -1);
                  setCurrentIdx(idx);
                  setAutoPlay(false);
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIdx ? 'w-8 bg-purple-500' : 'w-2 bg-gray-600'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>

        {/* Auto-play indicator */}
        {autoPlay && (
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-center mt-6 text-gray-400 text-sm"
          >
            ▶️ Slides auto-play in 5 seconds
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TestimonialCarousel;
