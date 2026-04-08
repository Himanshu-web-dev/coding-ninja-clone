import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Card3D({ children, className = '' }) {
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const rotateXValue = (y - rect.height / 2) * 0.05
    const rotateYValue = (x - rect.width / 2) * -0.05

    setRotateX(rotateXValue)
    setRotateY(rotateYValue)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
  }

  return (
    <motion.div
      className={`relative ${className}`}
      style={{
        perspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
      }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
      }}
    >
      <motion.div
        style={{
          transformStyle: 'preserve-3d',
        }}
        whileHover={{
          y: -20,
          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
