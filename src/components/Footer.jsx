import { motion } from 'framer-motion'

export default function Footer() {
  const footerSections = [
    {
      title: 'Company Info',
      items: ['Home', 'Courses', 'About Us', 'Blog'],
      isCompany: true
    },
    {
      title: 'Quick Links',
      items: ['Home', 'Courses', 'About Us', 'Blog']
    },
    {
      title: 'Resources',
      items: ['FAQ', 'Support', 'Community', 'Careers']
    }
  ]

  const socialLinks = [
    { icon: 'f', label: 'Facebook' },
    { icon: '𝕏', label: 'Twitter' },
    { icon: 'in', label: 'LinkedIn' },
    { icon: '▶', label: 'YouTube' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <footer className="bg-gray-900 text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          className="grid md:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <motion.div variants={itemVariants}>
            <motion.div 
              className="flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center"
                whileHover={{ rotate: 10 }}
              >
                <span className="text-white font-bold">CN</span>
              </motion.div>
              <span className="text-xl font-bold">Coding Ninjas</span>
            </motion.div>
            <p className="text-gray-400">Learn to code like a ninja with industry experts.</p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              {['Home', 'Courses', 'About Us', 'Blog'].map((link, index) => (
                <motion.li 
                  key={link}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 5, color: '#FF6B35' }}
                >
                  <a href="#" className="transition">{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants}>
            <h3 className="font-bold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400">
              {['FAQ', 'Support', 'Community', 'Careers'].map((link, index) => (
                <motion.li 
                  key={link}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 5, color: '#FF6B35' }}
                >
                  <a href="#" className="transition">{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social Media */}
          <motion.div variants={itemVariants}>
            <h3 className="font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4 flex-wrap">
              {socialLinks.map((social, index) => (
                <motion.a 
                  key={social.label}
                  href="#" 
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition text-sm font-semibold"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 10,
                    boxShadow: '0 0 20px rgba(255, 107, 53, 0.5)'
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="border-t border-gray-700 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-center gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p 
              className="text-gray-400 text-sm"
              variants={itemVariants}
            >
              © 2024 Coding Ninjas. All rights reserved.
            </motion.p>
            <motion.div 
              className="flex gap-6 text-gray-400 text-sm flex-wrap justify-center"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link, index) => (
                <motion.a 
                  key={link}
                  href="#" 
                  className="hover:text-orange-500 transition"
                  variants={itemVariants}
                  whileHover={{ scale: 1.1, color: '#FF6B35' }}
                >
                  {link}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}
