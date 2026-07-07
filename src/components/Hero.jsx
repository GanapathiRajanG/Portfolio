import React, { useState, useEffect } from 'react';
import { Download, ChevronRight, Send, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const typingStrings = [
    'Full Stack Developer',
    'MERN Stack Learner',
    'Data Analyst',
    'Problem Solver'
  ];

  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentFullString = typingStrings[currentStringIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && currentText === currentFullString) {
      // Pause at full text before deleting
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentStringIndex((prev) => (prev + 1) % typingStrings.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting
            ? currentFullString.substring(0, prev.length - 1)
            : currentFullString.substring(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentStringIndex]);

  const scrollToSection = (id) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-brand-primary/10 blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-brand-secondary/15 blur-[120px] animate-pulse-slow delay-2000"></div>
      <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-brand-accent/10 blur-[90px] animate-pulse-slow delay-4000"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Text Area */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left"
        >
          {/* Greeting Badge */}
          <div className="inline-flex items-center space-x-2 bg-slate-900/60 dark:bg-slate-900/60 light:bg-blue-50 border border-slate-800 dark:border-slate-800 light:border-blue-100 px-3 py-1.5 rounded-full w-fit">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            <span className="text-xs font-semibold text-gray-300 dark:text-gray-300 light:text-slate-700 tracking-wider uppercase">
              Open to Opportunities & Internships
            </span>
          </div>

          {/* Name & Title */}
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none mb-3">
              Hi, I'm <br />
              <span className="text-gradient font-black">Ganapathi Rajan G</span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-300 dark:text-gray-300 light:text-slate-700 mt-2 flex flex-wrap gap-x-2 gap-y-1">
              <span>Computer Science Engineering Student</span>
              <span className="text-brand-primary">•</span>
              <span>Full Stack Developer</span>
              <span className="text-brand-primary">•</span>
              <span>Data Analytics Enthusiast</span>
            </h2>
          </div>

          {/* Typing Subheading */}
          <div className="h-10 flex items-center">
            <span className="text-lg sm:text-xl font-mono text-brand-secondary flex items-center font-bold">
              &gt; <span className="ml-2">{currentText}</span>
              <span className="w-1.5 h-6 bg-brand-secondary ml-1 animate-pulse"></span>
            </span>
          </div>

          {/* Short Intro */}
          <p className="text-base sm:text-lg text-gray-400 dark:text-gray-400 light:text-slate-600 max-w-xl leading-relaxed">
            I enjoy building scalable web applications, solving challenging coding problems, and extracting meaningful insights from data. I continuously learn modern technologies and strive to create impactful software solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="/resume.pdf"
              download="Ganapathi_Rajan_G_Resume.pdf"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-medium shadow-lg shadow-brand-primary/20 flex items-center space-x-2 hover:shadow-brand-primary/40 transition-all duration-300"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('#projects')}
              className="px-6 py-3 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-white text-white dark:text-white light:text-slate-700 font-medium hover:bg-slate-900 hover:border-slate-700 dark:hover:bg-slate-900 light:hover:bg-slate-50 flex items-center space-x-2 transition-all duration-300"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('#contact')}
              className="px-6 py-3 rounded-xl border border-brand-primary/30 text-brand-primary font-medium hover:bg-brand-primary/10 flex items-center space-x-2 transition-all duration-300"
            >
              <Send className="h-4 w-4" />
              <span>Contact Me</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Profile Picture Column */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Outer rotating glowing circles */}
          <div className="absolute w-[290px] h-[290px] sm:w-[350px] sm:h-[350px] rounded-full border border-dashed border-brand-primary/20 animate-[spin_40s_linear_infinite]"></div>
          <div className="absolute w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-full border border-dashed border-brand-secondary/10 animate-[spin_60s_linear_infinite_reverse]"></div>
          
          {/* Background glow blob */}
          <div className="absolute w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] bg-brand-primary/20 rounded-full blur-[60px] animate-pulse"></div>

          {/* Profile Card Frame */}
          <div className="relative animate-float w-fit p-3 rounded-[32px] bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 shadow-2xl backdrop-blur-md">
            
            {/* Image Wrapper with Gradient Border */}
            <div className="relative rounded-[24px] overflow-hidden p-1 bg-gradient-to-tr from-brand-primary via-brand-accent to-brand-secondary">
              <div className="rounded-[20px] overflow-hidden bg-slate-950 w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] relative">
                <img 
                  src="/profile.jpeg" 
                  alt="Ganapathi Rajan G" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
                
                {/* Visual Overlay Glass Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>

            {/* Glowing Corner Accents */}
            <div className="absolute -top-1 -left-1 h-4 w-4 border-t-2 border-l-2 border-brand-primary rounded-tl-md"></div>
            <div className="absolute -top-1 -right-1 h-4 w-4 border-t-2 border-r-2 border-brand-primary rounded-tr-md"></div>
            <div className="absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-brand-primary rounded-bl-md"></div>
            <div className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-brand-primary rounded-br-md"></div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 cursor-pointer z-10" onClick={() => scrollToSection('#about')}>
        <span className="text-xs font-mono text-gray-500 hover:text-brand-primary tracking-widest uppercase transition-colors">Scroll Down</span>
        <div className="w-[24px] h-[40px] rounded-full border-2 border-gray-600 flex justify-center p-1.5">
          <motion.div 
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1.5 h-1.5 bg-brand-primary rounded-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
