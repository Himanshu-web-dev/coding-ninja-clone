import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navItems = [
    { label: 'Courses', href: '/#courses' },
    { label: 'Features', href: '/#features' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' }
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-blue-500 rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">CN</span>
          </div>
          <span className="text-lg font-bold text-gray-900">
            Coding Ninjas
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className="text-gray-700 hover:text-teal-600 font-medium transition"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex gap-3 items-center">
          <Link
            to="/login"
            className="px-6 py-2 text-teal-600 border border-teal-500 rounded-lg hover:bg-teal-50 transition font-medium"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition font-medium"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <motion.button 
          className="md:hidden flex flex-col gap-1"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div 
            className="w-6 h-0.5 bg-gray-900"
            animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          ></motion.div>
          <motion.div 
            className="w-6 h-0.5 bg-gray-900"
            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
          ></motion.div>
          <motion.div 
            className="w-6 h-0.5 bg-gray-900"
            animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          ></motion.div>
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={isMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden bg-white border-t border-gray-200 overflow-hidden"
      >
        <div className="p-4 flex flex-col gap-4">
          {navItems.map((item, index) => (
            <motion.a 
              key={item.label}
              href={item.href}
              className="text-gray-700 hover:text-teal-600"
              initial={{ x: -20, opacity: 0 }}
              animate={isMenuOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              {item.label}
            </motion.a>
          ))}
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              to="/login"
              className="block w-full px-6 py-2 text-teal-600 border border-teal-500 rounded-lg hover:bg-teal-50 text-center"
            >
              Login
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              to="/signup"
              className="block w-full px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 text-center"
            >
              Sign Up
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </header>
  )
}
