import React from 'react';
import { BookOpen, GraduationCap, Heart, Terminal, BrainCircuit, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const interestsList = [
    'Full Stack Development',
    'Data Analytics',
    'Web Development',
    'Problem Solving',
    'Artificial Intelligence',
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/3 right-0 w-64 h-64 rounded-full bg-brand-accent/5 blur-[80px]"></div>

      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Content Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Text Summary */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-800 flex items-center space-x-2">
              <Terminal className="text-brand-primary h-6 w-6" />
              <span>A Passionate Developer & Analytical Thinker</span>
            </h3>
            
            <p className="text-gray-300 dark:text-gray-300 light:text-slate-600 leading-relaxed">
              I'm a third-year Computer Science Engineering student at <strong>Sri Eshwar College of Engineering</strong> with a strong passion for Full Stack Development and Data Analytics.
            </p>
            
            <p className="text-gray-300 dark:text-gray-300 light:text-slate-600 leading-relaxed">
              I enjoy creating responsive, accessible, and user-centric web applications, exploring backend API architecture, and solving core Data Structures & Algorithms problems. In addition, I love working with data visualization tools like Power BI to parse complex data sets and translate them into meaningful business insights.
            </p>

            <p className="text-gray-300 dark:text-gray-300 light:text-slate-600 leading-relaxed">
              I believe in continuous learning, keeping up with standard web development practices, and building functional projects that solve real-world problems.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
          >
            {/* Education Card */}
            <div className="glass-card p-6 flex flex-col justify-between text-left group">
              <div>
                <div className="p-3 bg-brand-primary/10 w-fit rounded-xl border border-brand-primary/20 mb-4 group-hover:bg-brand-primary/20 transition-all duration-300">
                  <GraduationCap className="h-6 w-6 text-brand-primary" />
                </div>
                <h4 className="text-lg font-bold text-white dark:text-white light:text-slate-800 mb-2">Education</h4>
                <div className="space-y-2 mt-4">
                  <h5 className="font-semibold text-gray-200 dark:text-gray-200 light:text-slate-700 text-sm">B.E. Computer Science Engineering</h5>
                  <p className="text-gray-400 dark:text-gray-400 light:text-slate-500 text-xs">Sri Eshwar College of Engineering</p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-mono text-brand-secondary bg-brand-secondary/10 border border-brand-secondary/20 px-2.5 py-1 rounded-full">2024 – 2028</span>
                <span className="text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 font-semibold">CGPA: Pursuing</span>
              </div>
            </div>

            {/* Interests Card */}
            <div className="glass-card p-6 flex flex-col justify-between text-left group">
              <div>
                <div className="p-3 bg-brand-accent/10 w-fit rounded-xl border border-brand-accent/20 mb-4 group-hover:bg-brand-accent/20 transition-all duration-300">
                  <Heart className="h-6 w-6 text-brand-accent animate-pulse" />
                </div>
                <h4 className="text-lg font-bold text-white dark:text-white light:text-slate-800 mb-2">Interests</h4>
                <ul className="space-y-2 mt-4">
                  {interestsList.map((interest, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-gray-300 dark:text-gray-300 light:text-slate-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-accent"></span>
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 text-xs font-mono text-gray-500 flex items-center space-x-1">
                <BrainCircuit className="h-4 w-4 text-brand-accent" />
                <span>AI & Automation focused</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
