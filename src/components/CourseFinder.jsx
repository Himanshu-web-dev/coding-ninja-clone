import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight } from 'react-icons/fi';

const CourseFinder = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const courses = [
    { icon: '💻', name: 'Full Stack Web Development', duration: '12 months', students: '45K+', color: 'from-blue-500 to-cyan-500' },
    { icon: '📊', name: 'Data Science & ML', duration: '10 months', students: '32K+', color: 'from-purple-500 to-pink-500' },
    { icon: '📱', name: 'Android App Development', duration: '8 months', students: '28K+', color: 'from-green-500 to-emerald-500' },
    { icon: '⚡', name: 'Backend Development', duration: '10 months', students: '35K+', color: 'from-orange-500 to-red-500' },
    { icon: '🤖', name: 'AI/ML Advanced', duration: '12 months', students: '22K+', color: 'from-indigo-500 to-blue-500' },
    { icon: '🔐', name: 'Cyber Security', duration: '9 months', students: '18K+', color: 'from-red-500 to-pink-500' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-40"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      ></motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
            Explore Trending <span className="text-orange-500">Courses</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our most popular programs designed for all skill levels. Each course includes live projects, mentorship, and guaranteed placement support.
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-orange-300 transition-all group cursor-pointer"
            >
              {/* Icon */}
              <motion.div
                className={`text-5xl mb-4 inline-block`}
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                {course.icon}
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition">
                {course.name}
              </h3>

              {/* Meta Info */}
              <div className="space-y-2 mb-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span>⏱️</span>
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>👥</span>
                  <span>{course.students} learners</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1 bg-gray-200 rounded-full mb-6 overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${course.color}`}
                  initial={{ width: 0 }}
                  animate={inView ? { width: '100%' } : {}}
                  transition={{ duration: 1.5, delay: idx * 0.1 }}
                ></motion.div>
              </div>

              {/* Rating & Enroll */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span>⭐</span>
                  <span className="text-sm font-semibold text-gray-900">4.9/5</span>
                </div>
                <motion.button
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-2 text-orange-600 font-bold hover:text-orange-700 transition group/btn"
                >
                  Enroll
                  <FiArrowRight className="group-hover/btn:translate-x-1 transition" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Can't decide? Let our experts help you find the perfect course
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-lg shadow-lg hover:shadow-orange-500/50 transition-all flex items-center justify-center gap-3 group mx-auto"
          >
            <span>📞 Book Free Consultation</span>
            <FiArrowRight className="group-hover:translate-x-1 transition" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CourseFinder;
