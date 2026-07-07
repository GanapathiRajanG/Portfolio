import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowUp, Sparkles, Terminal } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Internships from './components/Internships';
import Certifications from './components/Certifications';
import CodingProfiles from './components/CodingProfiles';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Light and performance-friendly particles background
const ParticlesBackground = () => {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    const pArray = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1.5,
      duration: Math.random() * 15 + 15,
      delay: Math.random() * -20,
    }));
    setParticles(pArray);
  }, []);
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-brand-primary/10 rounded-full dark:bg-brand-primary/10 light:bg-brand-primary/5"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -600],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [isLightMode, setIsLightMode] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if screen is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Theme Toggle Function
  const toggleTheme = () => {
    const body = document.body;
    if (body.classList.contains('light-mode')) {
      body.classList.remove('light-mode');
      setIsLightMode(false);
    } else {
      body.classList.add('light-mode');
      setIsLightMode(true);
    }
  };

  // Scroll Tracking (Scroll-to-Top display)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom Cursor and Mouse Glow Follower
  useEffect(() => {
    if (loading || isMobile) return;

    const updateMouse = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Determine if cursor is hovering over an interactive element
      const target = e.target;
      if (target && target.closest('a, button, input, textarea, select, [role="button"], .glass-card, .clickable-card')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', updateMouse);
    document.body.classList.add('custom-cursor-enabled');

    return () => {
      window.removeEventListener('mousemove', updateMouse);
      document.body.classList.remove('custom-cursor-enabled');
    };
  }, [loading, isMobile]);

  // Loading Screen Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-[#0B0B0B] flex flex-col items-center justify-center text-white"
          >
            <div className="relative flex flex-col items-center">
              {/* Spinning Ring */}
              <div className="w-20 h-20 rounded-full border-2 border-brand-primary/20 border-t-brand-primary animate-spin mb-4"></div>
              {/* Inner floating logo */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
                transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
                className="absolute top-6 flex items-center justify-center"
              >
                <Terminal className="h-8 w-8 text-brand-secondary" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <h3 className="text-xl font-bold font-sans tracking-wide">
                  Ganapathi <span className="text-brand-primary">Rajan</span>
                </h3>
                <p className="text-xs text-gray-500 font-mono mt-1 tracking-widest uppercase">
                  Loading Experience...
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="relative min-h-screen w-full transition-colors duration-300">
          
          {/* Custom Cursor Ring (Hidden on Mobile) */}
          {!isMobile && (
            <>
              <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-primary pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(59,130,246,0.2)]"
                animate={{
                  x: mousePos.x,
                  y: mousePos.y,
                  scale: isHovered ? 1.5 : 1,
                  borderColor: isHovered ? '#60A5FA' : '#3B82F6',
                  backgroundColor: isHovered ? 'rgba(59, 130, 246, 0.05)' : 'rgba(0, 0, 0, 0)'
                }}
                transition={{ type: 'spring', stiffness: 350, damping: 28, mass: 0.2 }}
              />
              <div
                className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-brand-secondary pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: mousePos.x,
                  top: mousePos.y
                }}
              />
            </>
          )}

          {/* Mouse Follow Glow Blur (Hidden on Mobile) */}
          {!isMobile && (
            <div
              className="fixed w-[500px] h-[500px] rounded-full pointer-events-none z-0 transform -translate-x-1/2 -translate-y-1/2 blur-[140px] transition-all duration-300 opacity-60 dark:opacity-60 light:opacity-30"
              style={{
                left: mousePos.x,
                top: mousePos.y,
                background: `radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, rgba(6, 182, 212, 0.04) 50%, transparent 80%)`
              }}
            />
          )}

          {/* Particles dust */}
          <ParticlesBackground />

          {/* Navigation */}
          <Navbar isLightMode={isLightMode} toggleTheme={toggleTheme} />

          {/* Page Sections with transitions */}
          <main className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <Hero />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <About />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <Skills />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <Projects />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <Internships />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <Certifications />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <CodingProfiles />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <Achievements />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <Contact />
            </motion.div>
          </main>

          {/* Footer */}
          <Footer />

          {/* Floating Scroll-to-Top Button */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-brand-primary text-white shadow-lg shadow-brand-primary/30 hover:bg-brand-primary/95 transition-all select-none"
                aria-label="Scroll to top"
              >
                <ArrowUp className="h-5 w-5" />
              </motion.button>
            )}
          </AnimatePresence>

        </div>
      )}
    </>
  );
}

export default App;
