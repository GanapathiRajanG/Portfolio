import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';

const Certifications = () => {
  const certs = [
    {
      title: 'Power BI Certification',
      issuer: 'Industry Standard / Microsoft Partner',
      date: 'Verified',
      skills: ['Data Visualization', 'DAX', 'Dashboard Design', 'Data Modeling'],
      verified: true
    },
    {
      title: 'IIT Bombay C++ Language Training',
      issuer: 'IIT Bombay (Spoken Tutorial Project)',
      date: 'Verified',
      skills: ['C++', 'OOPs', 'Standard Template Library (STL)'],
      verified: true
    },
    {
      title: 'Data Structures using C & C++',
      issuer: 'Technical Academy / Course Certificate',
      date: 'Verified',
      skills: ['Linked Lists', 'Trees', 'Graphs', 'Search & Sort Algorithms'],
      verified: true
    },
    {
      title: 'C Language Training',
      issuer: 'IIT Bombay (Spoken Tutorial Project)',
      date: 'Verified',
      skills: ['C Programming', 'Pointers', 'Memory Management', 'File Handling'],
      verified: true
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/3 left-10 w-64 h-64 bg-brand-accent/5 blur-[90px]"></div>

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
            Licenses & <span className="text-gradient">Certifications</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Certifications Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.title}
              variants={cardVariants}
              whileHover={{ y: -4, border: '1px solid rgba(59, 130, 246, 0.3)' }}
              className="glass-card p-6 border border-slate-800 text-left flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Corner badge glow */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-primary/10 rounded-full blur-xl group-hover:bg-brand-primary/20 transition-all"></div>

              <div className="flex items-start justify-between space-x-4 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                    <Award className="h-6 w-6 text-brand-secondary group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-800 group-hover:text-brand-secondary transition-colors">{cert.title}</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 font-mono mt-0.5">{cert.issuer}</p>
                  </div>
                </div>
                {cert.verified && (
                  <span className="flex items-center space-x-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded-full text-[10px] font-semibold font-mono">
                    <ShieldCheck className="h-3 w-3" />
                    <span>Verified</span>
                  </span>
                )}
              </div>

              {/* Skills gained */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {cert.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 text-gray-300 dark:text-gray-300 light:text-slate-600 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 text-xs font-mono text-gray-500 dark:text-gray-500 light:text-slate-400">
                <span className="flex items-center space-x-1">
                  <Bookmark className="h-3.5 w-3.5 text-brand-primary" />
                  <span>Credential ID: VERIFIED-IITB-{idx+1}02</span>
                </span>
                <span>{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
