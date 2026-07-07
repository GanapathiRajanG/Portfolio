import React from 'react';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Internships = () => {
  const experiences = [
    {
      role: 'Modern Full Stack Intern',
      company: 'Modern Full Stack Internship',
      period: 'Recent',
      description: 'Completed a Modern Full Stack Development internship focused on building scalable web applications using Next.js, TypeScript, GraphQL, and MongoDB. Gained hands-on experience in developing responsive user interfaces, API integration, database management, and full-stack application development.',
      details: [
        'Built responsive, high-performance user interfaces using Next.js and TypeScript.',
        'Integrated GraphQL APIs and managed schemas for seamless data query optimization.',
        'Assisted in server-side database design and management using MongoDB.'
      ]
    },
    {
      role: 'MERN Stack Intern',
      company: 'MERN Stack Internship',
      period: 'Internship Duration',
      description: 'Worked on MongoDB, Express.js, React and Node.js (MERN) stack applications, REST APIs, backend development, and database integration.',
      details: [
        'Designed and integrated robust RESTful endpoints with Node.js and Express.',
        'Managed and structured schemas in MongoDB for clean data persistence.',
        'Collaborated on front-end components using React and styled with Tailwind CSS.'
      ]
    },
    {
      role: 'Web Development Intern',
      company: 'Octanet',
      period: 'Internship Duration',
      description: 'Developed an e-commerce landing page using HTML, CSS, and JavaScript. Improved responsive web design principles and frontend UI development capabilities.',
      details: [
        'Built full-responsive layout with custom responsive CSS grids and Flexbox.',
        'Programmed dynamic product filters and search features using vanilla JavaScript.',
        'Ensured fast page loading and clean, structured HTML markup.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-950/10">
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-brand-primary/5 blur-[100px]"></div>

      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            Work & <span className="text-gradient">Internships</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 md:mt-16">
          {/* Vertical central line (desktop) or left line (mobile) */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-primary/80 via-brand-secondary/40 to-slate-900 transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx}
                  className="relative flex flex-col md:flex-row items-stretch"
                >
                  {/* Glowing Node Dot */}
                  <div className="absolute left-[10px] md:left-1/2 top-4 w-[20px] h-[20px] rounded-full bg-[#0B0B0B] border-4 border-brand-primary transform -translate-x-0 md:-translate-x-1/2 z-20 shadow-md shadow-brand-primary/50 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 bg-brand-secondary rounded-full animate-ping"></span>
                  </div>

                  {/* Left Side (Desktop: content or spacer) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 text-left ${isEven ? 'md:text-right flex md:justify-end' : 'order-1 md:order-2 md:pl-12 md:pr-0 md:text-left flex justify-start'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="glass-card p-6 md:p-8 border border-slate-800 w-full hover:border-brand-primary/40 transition-colors duration-300 relative group"
                    >
                      {/* Sub-glowing shadow */}
                      <div className="absolute -inset-px bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>

                      <div className={`flex flex-col ${isEven ? 'md:items-end' : 'items-start'} mb-3`}>
                        <div className="flex items-center space-x-2 bg-brand-primary/15 border border-brand-primary/30 px-3 py-1 rounded-full text-brand-secondary text-xs font-mono mb-2">
                          <Calendar className="h-3 w-3" />
                          <span>{exp.period}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-800 flex items-center space-x-2">
                          {!isEven && <Briefcase className="h-5 w-5 text-brand-primary" />}
                          <span>{exp.role}</span>
                          {isEven && <Briefcase className="h-5 w-5 text-brand-primary" />}
                        </h3>
                        <p className="text-sm font-semibold text-gray-400 dark:text-gray-400 light:text-slate-500 font-mono mt-0.5">{exp.company}</p>
                      </div>

                      <p className="text-sm text-gray-300 dark:text-gray-300 light:text-slate-600 leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      <ul className={`space-y-2 text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 ${isEven ? 'md:text-right' : 'text-left'}`}>
                        {exp.details.map((detail, dIdx) => (
                          <li key={dIdx} className={`flex items-start ${isEven ? 'md:justify-end' : 'justify-start'} space-x-2`}>
                            {(!isEven || window.innerWidth < 768) && <ChevronRight className="h-3.5 w-3.5 text-brand-secondary flex-shrink-0 mt-0.5" />}
                            <span>{detail}</span>
                            {isEven && window.innerWidth >= 768 && <ChevronRight className="h-3.5 w-3.5 text-brand-secondary flex-shrink-0 mt-0.5" />}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Spacer for desktop layout (just an empty block on the opposite side) */}
                  <div className={`hidden md:block w-1/2 ${isEven ? 'order-2 pl-12' : 'order-1 pr-12'}`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Internships;
