import React from 'react';
import { ExternalLink, Database, Search, MessageSquare, Compass, Terminal } from 'lucide-react';
import { Github } from './BrandIcons';
import { motion } from 'framer-motion';

const Projects = () => {
  const projectList = [
    {
      title: 'Web Scraper & Data Analyzer',
      description: 'Developed a Python-based web scraping system using BeautifulSoup and Selenium to collect structured data from dynamic websites. Cleaned and analyzed data using Pandas and NumPy to generate meaningful insights.',
      tech: ['Python', 'BeautifulSoup', 'Selenium', 'Pandas', 'NumPy'],
      github: 'https://github.com/GanapathiRajanG/weB_SCRAPPER.git',
      icon: <Search className="h-6 w-6 text-brand-primary" />,
      gradient: 'from-blue-600/20 to-cyan-600/10',
      mock: (
        <div className="w-full h-full bg-slate-950/60 rounded-xl p-4 font-mono text-[10px] text-brand-secondary border border-slate-800 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="flex items-center space-x-1.5"><Terminal className="h-3.5 w-3.5" /> <span>scraper.py</span></span>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
          </div>
          <div className="space-y-1.5 overflow-hidden flex-grow text-left">
            <p className="text-gray-500">&gt; python scraper.py --target="e-commerce"</p>
            <p className="text-emerald-400">INFO: Initializing Selenium webdriver...</p>
            <p className="text-emerald-400">INFO: Loading target DOM structure...</p>
            <p className="text-brand-accent">SUCCESS: Scraped 250 records using BeautifulSoup</p>
            <p className="text-purple-400">PANDAS: pandas.DataFrame.describe()</p>
            <p className="text-gray-400">Mean price: $42.50 | Std Dev: 12.4 | Missing: 0</p>
          </div>
          <div className="border-t border-slate-800 pt-2 flex items-center justify-between text-gray-500">
            <span>Rows: 250 | Columns: 8</span>
            <span>Task Completed</span>
          </div>
        </div>
      )
    },
    {
      title: 'Chatting Website',
      description: 'A real-time chatting web application that enables users to exchange instant messages through a secure and user-friendly interface. Designed to provide seamless communication with responsive and interactive features.',
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Socket.io'],
      github: {
        frontend: 'https://github.com/GanapathiRajanG/Chatting-Website-Frontend-.git',
        backend: 'https://github.com/GanapathiRajanG/Chatting-Website-Backend-.git'
      },
      icon: <MessageSquare className="h-6 w-6 text-brand-secondary" />,
      gradient: 'from-cyan-600/20 to-purple-600/10',
      mock: (
        <div className="w-full h-full bg-slate-950/60 rounded-xl p-3 text-white border border-slate-800 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2 text-[10px]">
            <span className="font-bold flex items-center space-x-1"><MessageSquare className="h-3 w-3" /> <span>Chat Room</span></span>
            <span className="text-brand-accent font-mono">SOCKET: Active</span>
          </div>
          <div className="space-y-2 flex-grow overflow-hidden flex flex-col justify-end text-left">
            <div className="bg-slate-900 border border-slate-800 p-1.5 rounded-lg rounded-tl-none w-[80%] text-[9px]">
              Hey! Is the socket connection active?
            </div>
            <div className="bg-brand-primary/10 border border-brand-primary/20 p-1.5 rounded-lg rounded-tr-none w-[80%] self-end text-[9px] text-right text-brand-secondary">
              Yes, instant messaging works!
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Bullsworth College',
      description: 'A comprehensive campus portal web application designed for Bullsworth College. Streamlines course selections, grade tracking, faculty communications, and student registrations through a secure role-based dashboard.',
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      github: {
        frontend: 'https://github.com/GanapathiRajanG/Bullsworth-college-Frontend.git',
        backend: 'https://github.com/GanapathiRajanG/Bullsworth-College-Backend.git'
      },
      icon: <Database className="h-6 w-6 text-brand-accent" />,
      gradient: 'from-emerald-600/20 to-blue-600/10',
      mock: (
        <div className="w-full h-full bg-slate-950/60 rounded-xl p-3 text-white border border-slate-800 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2 text-[10px]">
            <span className="font-bold flex items-center space-x-1"><Compass className="h-3 w-3" /> <span>Dashboard</span></span>
            <span className="text-brand-accent font-mono">API: OK (200)</span>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-grow overflow-hidden items-center">
            <div className="bg-slate-900/60 border border-slate-800 p-1.5 rounded-lg text-center">
              <p className="text-gray-500 text-[8px]">COURSES</p>
              <p className="text-xs font-bold text-white">8 Active</p>
            </div>
            <div className="bg-slate-900/60 border border-slate-800 p-1.5 rounded-lg text-center">
              <p className="text-gray-500 text-[8px]">ATTENDANCE</p>
              <p className="text-xs font-bold text-brand-secondary">94%</p>
            </div>
            <div className="col-span-2 bg-slate-900/60 border border-slate-800 p-1 rounded-lg">
              <div className="h-6 flex items-end space-x-1.5 justify-around px-2">
                <span className="bg-brand-primary h-3 w-3 rounded-t-sm"></span>
                <span className="bg-brand-secondary h-5 w-3 rounded-t-sm"></span>
                <span className="bg-brand-accent h-4 w-3 rounded-t-sm"></span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Peer-to-Peer Note sharing',
      description: 'A collaborative notes-sharing platform where students can upload, search, and download course notes in a decentralized or peer-to-peer fashion. Designed with a clean interface, search filters, and file preview features.',
      tech: ['React', 'Express.js', 'Node.js', 'MongoDB'],
      github: 'https://github.com/GanapathiRajanG/FSD-P2P-note-sharing.git',
      icon: <Compass className="h-6 w-6 text-purple-400" />,
      gradient: 'from-purple-600/20 to-pink-600/10',
      mock: (
        <div className="w-full h-full bg-slate-950/60 rounded-xl p-4 font-mono text-[10px] text-purple-400 border border-slate-800 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="flex items-center space-x-1.5"><Terminal className="h-3.5 w-3.5" /> <span>p2p-share</span></span>
            <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span>
          </div>
          <div className="space-y-1 overflow-hidden flex-grow text-left">
            <p className="text-gray-500">&gt; npm run dev</p>
            <p className="text-purple-400">P2P: Host connection active...</p>
            <p className="text-purple-400">FILE: index_notes_cpp.pdf (4.2 MB)</p>
            <p className="text-emerald-400">PEERS: 4 Active | Speed: 1.2 MB/s</p>
          </div>
        </div>
      )
    },
    {
      title: 'Brain Tumour Analyser',
      description: 'A deep learning-based brain tumor classification system that analyzes MRI scans using a Convolutional Neural Network (CNN). It predicts tumor categories with high accuracy and demonstrates the application of AI in medical image analysis. The project includes data preprocessing, model training, and performance evaluation to ensure reliable and accurate classification results.',
      tech: ['Python', 'CNN', 'Deep Learning', 'TensorFlow', 'Keras'],
      github: 'https://github.com/GanapathiRajanG/Brain_Tumor-Project.git',
      icon: <Search className="h-6 w-6 text-rose-400" />,
      gradient: 'from-rose-600/20 to-orange-600/10',
      mock: (
        <div className="w-full h-full bg-slate-950/60 rounded-xl p-4 font-mono text-[10px] text-rose-400 border border-slate-800 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="flex items-center space-x-1.5"><Terminal className="h-3.5 w-3.5" /> <span>cnn_model.py</span></span>
            <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
          </div>
          <div className="space-y-1 overflow-hidden flex-grow text-left">
            <p className="text-gray-500">&gt; python cnn_model.py --predict</p>
            <p className="text-rose-400">CNN: Analyzing input MRI scan...</p>
            <p className="text-emerald-400">RESULT: Glioma Tumor (Conf: 98.4%)</p>
          </div>
        </div>
      )
    },
    {
      title: 'Virtual Classroom',
      description: 'A web-based virtual classroom platform that enables online learning through course management, assignments, and real-time communication. Designed to enhance collaboration between students and instructors in a digital environment.',
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      github: 'https://github.com/GanapathiRajanG/Virtual-Classroom.git',
      icon: <MessageSquare className="h-6 w-6 text-teal-400" />,
      gradient: 'from-teal-600/20 to-blue-600/10',
      mock: (
        <div className="w-full h-full bg-slate-950/60 rounded-xl p-4 font-mono text-[10px] text-teal-400 border border-slate-800 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="flex items-center space-x-1.5"><Terminal className="h-3.5 w-3.5" /> <span>classroom</span></span>
            <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
          </div>
          <div className="space-y-1 overflow-hidden flex-grow text-left">
            <p className="text-gray-500">&gt; system status</p>
            <p className="text-teal-400">SOCKETS: 12 connections</p>
            <p className="text-emerald-400">DB: Handin recorded successfully</p>
          </div>
        </div>
      )
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-brand-secondary/5 blur-[150px]"></div>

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
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Projects Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="space-y-12"
        >
          {projectList.map((project, idx) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="glass-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch border border-slate-800 p-6 lg:p-8"
            >
              {/* Project Mock Visual */}
              <div className={`lg:col-span-5 h-[200px] lg:h-auto min-h-[220px] rounded-2xl bg-gradient-to-tr ${project.gradient} p-4 flex items-center justify-center relative overflow-hidden group`}>
                <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[2px]"></div>
                <div className="w-full h-full relative z-10 flex items-center justify-center transform group-hover:scale-[1.02] transition-transform duration-500">
                  {project.mock}
                </div>
              </div>

              {/* Project Info */}
              <div className="lg:col-span-7 flex flex-col justify-between text-left space-y-6">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                      {project.icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white dark:text-white light:text-slate-800">{project.title}</h3>
                  </div>

                  <p className="text-sm sm:text-base text-gray-300 dark:text-gray-300 light:text-slate-600 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((techItem) => (
                      <span 
                        key={techItem}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-brand-secondary border border-slate-800 dark:border-slate-800 light:border-slate-200"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Actions */}
                <div className="flex items-center space-x-4 pt-4 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
                  {typeof project.github === 'object' ? (
                    <>
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.github.frontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-white text-gray-300 dark:text-gray-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-800 font-medium hover:border-slate-700 flex items-center space-x-2 transition-all text-xs sm:text-sm"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub (Frontend)</span>
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.github.backend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-white text-gray-300 dark:text-gray-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-800 font-medium hover:border-slate-700 flex items-center space-x-2 transition-all text-xs sm:text-sm"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub (Backend)</span>
                      </motion.a>
                    </>
                  ) : (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-white text-gray-300 dark:text-gray-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-800 font-medium hover:border-slate-700 flex items-center space-x-2 transition-all"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
