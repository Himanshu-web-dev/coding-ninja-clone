import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingCTA = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const actions = [
    {
      icon: '💬',
      label: 'Chat with us',
      color: 'from-blue-500 to-cyan-500',
      action: () => setShowPopup(true),
    },
    {
      icon: '📱',
      label: 'WhatsApp',
      color: 'from-green-500 to-emerald-500',
      action: () => window.open('https://wa.me/919999999999'),
    },
    {
      icon: '📞',
      label: 'Call us',
      color: 'from-orange-500 to-red-500',
      action: () => window.open('tel:18001233598'),
    },
    {
      icon: '📧',
      label: 'Email',
      color: 'from-purple-500 to-pink-500',
      action: () => window.open('mailto:contact@codingninjas.com'),
    },
  ];

  const containerVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: { type: 'spring', stiffness: 260, damping: 20 },
    },
    exit: { scale: 0 },
  };

  const itemVariants = {
    hidden: { scale: 0, y: 20 },
    visible: (i) => ({
      scale: 1,
      y: 0,
      transition: { delay: i * 0.1, type: 'spring', stiffness: 200 },
    }),
    exit: { scale: 0, y: 20 },
  };

  return (
    <>
      {/* Main Floating Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-40"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            scale: isOpen ? 1.1 : 1,
            boxShadow: isOpen ? '0 0 40px rgba(249, 115, 22, 0.6)' : '0 8px 20px rgba(0, 0, 0, 0.3)',
          }}
          className="relative w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-3xl shadow-lg hover:shadow-xl transition-all group"
        >
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          >
            💬
          </motion.div>

          {/* Pulse Animation */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-orange-400"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          ></motion.div>

          {/* Notification Badge */}
          <motion.div
            className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            !
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Action Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-40 space-y-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {actions.map((action, i) => (
              <motion.button
                key={i}
                custom={i}
                variants={itemVariants}
                whileHover={{ scale: 1.1, x: 10 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  action.action();
                  setIsOpen(false);
                }}
                className={`flex items-center gap-2 px-4 py-3 bg-gradient-to-r ${action.color} text-white rounded-lg shadow-lg hover:shadow-xl transition-all whitespace-nowrap group`}
              >
                <span className="text-xl">{action.icon}</span>
                <span className="font-semibold text-sm hidden sm:inline group-hover:inline">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Popup Modal */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="fixed bottom-6 right-6 z-50"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
          >
            <div className="w-80 bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold">Chat with our team</p>
                    <p className="text-sm text-orange-100">Usually replies in minutes</p>
                  </div>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    onClick={() => setShowPopup(false)}
                    className="text-white text-2xl hover:scale-110"
                  >
                    ✕
                  </motion.button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                <p className="text-gray-800 text-sm">
                  👋 Hi there! Have questions about our courses? We're here to help!
                </p>

                {/* Quick Questions */}
                <div className="space-y-2">
                  {['Course details', 'Job guarantee', 'Payment options'].map((q, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ x: 4 }}
                      className="w-full text-left px-3 py-2 bg-gray-100 hover:bg-orange-100 text-gray-800 rounded-lg text-sm transition-colors"
                    >
                      {q} →
                    </motion.button>
                  ))}
                </div>

                {/* Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg font-bold"
                  >
                    →
                  </motion.button>
                </div>

                {/* Footer */}
                <p className="text-xs text-gray-500 text-center">
                  Response time: Usually within 2 minutes ⚡
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop when menu is open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-30"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingCTA;
