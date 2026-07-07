import React from 'react';
import { Code2, LayoutTemplate, Server, Database, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 className="h-6 w-6 text-brand-primary" />,
      skills: [
        { name: 'Java', level: 85 },
        { name: 'Python', level: 80 },
        { name: 'C', level: 75 },
        { name: 'C++', level: 78 },
        { name: 'JavaScript', level: 82 }
      ],
      color: 'from-blue-500/10 to-blue-600/10 border-blue-500/20'
    },
    {
      title: 'Frontend Development',
      icon: <LayoutTemplate className="h-6 w-6 text-brand-secondary" />,
      skills: [
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
        { name: 'React', level: 80 },
        { name: 'Tailwind CSS', level: 88 }
      ],
      color: 'from-cyan-500/10 to-cyan-600/10 border-cyan-500/20'
    },
    {
      title: 'Backend Development',
      icon: <Server className="h-6 w-6 text-brand-accent" />,
      skills: [
        { name: 'Node.js', level: 75 },
        { name: 'Express.js', level: 78 },
        { name: 'REST APIs', level: 82 }
      ],
      color: 'from-emerald-500/10 to-emerald-600/10 border-emerald-500/20'
    },
    {
      title: 'Database Management',
      icon: <Database className="h-6 w-6 text-purple-400" />,
      skills: [
        { name: 'MongoDB', level: 78 }
      ],
      color: 'from-purple-500/10 to-purple-600/10 border-purple-500/20'
    },
    {
      title: 'Tools & Libraries',
      icon: <Settings className="h-6 w-6 text-pink-400" />,
      skills: [
        { name: 'Git', level: 82 },
        { name: 'GitHub', level: 85 },
        { name: 'VS Code', level: 90 },
        { name: 'Power BI', level: 78 },
        { name: 'BeautifulSoup', level: 80 },
        { name: 'Selenium', level: 75 },
        { name: 'Pandas', level: 82 },
        { name: 'NumPy', level: 80 }
      ],
      color: 'from-pink-500/10 to-pink-600/10 border-pink-500/20'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-950/20">
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-primary/5 blur-[120px]"></div>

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
            My <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Skills Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className={`glass-card p-6 border bg-gradient-to-br ${category.color} text-left flex flex-col h-full`}
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 bg-slate-900/60 dark:bg-slate-900/60 light:bg-white rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-800">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4 flex-grow">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-gray-300 dark:text-gray-300 light:text-slate-700">{skill.name}</span>
                      <span className="text-xs font-mono text-gray-400 dark:text-gray-400 light:text-slate-500">{skill.level}%</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="w-full h-1.5 bg-slate-900 dark:bg-slate-900 light:bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                        className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
