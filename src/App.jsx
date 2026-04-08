import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import CourseFinder from './components/CourseFinder'
import Courses from './components/Courses'
import Features from './components/Features'
import RealProjects from './components/RealProjects'
import LearningFeatures from './components/LearningFeatures'
import Community from './components/Community'
import Placement from './components/Placement'
import EnhancedTestimonials from './components/EnhancedTestimonials'
import NewsPress from './components/NewsPress'
import Certifications from './components/Certifications'
import WhyChooseUs from './components/WhyChooseUs'
import TestimonialCarousel from './components/TestimonialCarousel'
import Pricing from './components/Pricing'
import BookDemo from './components/BookDemo'
import FAQSection from './components/FAQSection'
import ReadyToStart from './components/ReadyToStart'
import Stats from './components/Stats'
import Footer from './components/Footer'
import ParticleBackground from './components/ParticleBackground'
import FloatingCTA from './components/FloatingCTA'
import ScrollToTop from './components/ScrollToTop'
import { motion } from 'framer-motion'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'

function Home() {
  return (
    <motion.div 
      className="w-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <ParticleBackground />
      <Header />
      <Hero />
      <CourseFinder />
      <Courses />
      <Features />
      <RealProjects />
      <LearningFeatures />
      <Community />
      <Placement />
      <EnhancedTestimonials />
      <TestimonialCarousel />
      <WhyChooseUs />
      <Pricing />
      <BookDemo />
      <NewsPress />
      <Certifications />
      <FAQSection />
      <ReadyToStart />
      <Stats />
      <Footer />
      
      {/* Fixed Position Components */}
      <FloatingCTA />
      <ScrollToTop />
    </motion.div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
  )
}

export default App
