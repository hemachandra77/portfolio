import React from 'react'
import { motion, useScroll } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import CustomCursor from './components/CustomCursor'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Blog from './components/Blog'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#111', color: '#fff', border: '1px solid #ff2a2a' } }} />
      <CustomCursor />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-[#ff2a2a] origin-left z-[100] shadow-[0_0_10px_rgba(255,42,42,0.8)]"
        style={{ scaleX: scrollYProgress }}
      />
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Blog />
      <Contact />
      <Footer />
      <Chatbot />
    </>
  )
}

export default App
