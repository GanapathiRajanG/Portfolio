import React from 'react';
import { Mail, Code2, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { motion } from 'framer-motion';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { icon: <Mail className="h-5 w-5" />, href: 'mailto:ganapathirajan06@gmail.com', label: 'Email' },
    { icon: <Linkedin className="h-5 w-5" />, href: 'https://www.linkedin.com/in/ganapathi-rajan-g-5824b2375', label: 'LinkedIn' },
    { icon: <Code2 className="h-5 w-5" />, href: 'https://leetcode.com/u/Ganapathi_Rajan_G/', label: 'LeetCode' },
    { icon: <Github className="h-5 w-5" />, href: 'https://github.com/GanapathiRajanG', label: 'GitHub' }
  ];

  return (
    <footer className="border-t border-slate-900/60 dark:border-slate-900/60 light:border-slate-200 bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
        
        {/* Author / Copy */}
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold text-gray-200 dark:text-gray-200 light:text-slate-700">
            Designed & Developed by <span className="text-brand-primary">Ganapathi Rajan G</span>
          </p>
          <p className="text-xs text-gray-500 mt-1">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center space-x-4">
          {socials.map((social, idx) => (
            <motion.a
              key={idx}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={social.href}
              target={social.href !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={social.label}
              className="p-2.5 rounded-xl border border-slate-900 dark:border-slate-900 light:border-slate-200 bg-slate-950/60 dark:bg-slate-950/60 light:bg-white text-gray-400 dark:text-gray-400 light:text-slate-600 hover:text-brand-primary hover:border-brand-primary/30 dark:hover:text-brand-primary dark:hover:border-brand-primary/30 light:hover:text-brand-primary light:hover:border-brand-primary/20 transition-all duration-300"
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Scroll to Top */}
        <div>
          <motion.button
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="p-2.5 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-white text-gray-400 hover:text-brand-primary transition-all flex items-center space-x-1.5"
            title="Scroll to Top"
          >
            <span className="text-xs font-mono">Back to Top</span>
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
