import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Counter = ({ value, duration = 1.5, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-bold text-4xl sm:text-5xl font-mono text-gradient">
      {count}{suffix}
    </span>
  );
};

const Achievements = () => {
  const stats = [
    {
      title: 'Programming Languages',
      value: '5',
      suffix: '',
      description: 'Java, Python, C, C++, JavaScript'
    },
    {
      title: 'Projects Completed',
      value: '10',
      suffix: '+',
      description: 'Web development, scrapers, NLP chatbots'
    },
    {
      title: 'Internships Completed',
      value: '3',
      suffix: '',
      description: 'Web, MERN & Modern Full Stack'
    },
    {
      title: 'Certifications Earned',
      value: '4',
      suffix: '',
      description: 'Power BI, IIT Bombay programming'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-950/40 border-y border-slate-900/60 dark:border-slate-900/60 light:border-slate-200">
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-brand-primary/5 blur-[100px]"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 border border-slate-900/80 dark:border-slate-900/80 light:border-slate-100 flex flex-col items-center justify-center text-center relative group"
            >
              {/* Soft glow hover */}
              <div className="absolute -inset-px bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>

              {/* Numerical Value */}
              <Counter value={stat.value} suffix={stat.suffix} />

              {/* Title */}
              <h3 className="text-sm sm:text-base font-bold text-white dark:text-white light:text-slate-800 mt-3 mb-1">
                {stat.title}
              </h3>

              {/* Sub-description */}
              <p className="text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 leading-normal max-w-[200px]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
