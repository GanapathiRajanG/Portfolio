import React from 'react';
import { ExternalLink, Code2, Award, Trophy, Star } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { motion } from 'framer-motion';

const CodingProfiles = () => {
  const profiles = [
    {
      name: 'LeetCode',
      icon: <Code2 className="h-7 w-7 text-yellow-500" />,
      url: 'https://leetcode.com/u/Ganapathi_Rajan_G/',
      tag: '@Ganapathi_Rajan_G',
      color: 'hover:border-yellow-500/30 hover:shadow-yellow-500/5',
      statLabel: 'Problem Solving Stats',
      extra: (
        <div className="space-y-3 w-full mt-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 dark:text-gray-400 light:text-slate-500">Solved Problems</span>
            <span className="font-mono text-white dark:text-white light:text-slate-800 font-bold">150+ Solved</span>
          </div>
          {/* Custom Leetcode Stats mockup */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-1.5 text-center">
              <span className="text-[8px] text-emerald-400 block font-mono">EASY</span>
              <span className="text-xs font-bold text-emerald-400 font-mono">75</span>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-1.5 text-center">
              <span className="text-[8px] text-yellow-400 block font-mono">MEDIUM</span>
              <span className="text-xs font-bold text-yellow-400 font-mono">65</span>
            </div>
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-lg p-1.5 text-center">
              <span className="text-[8px] text-rose-400 block font-mono">HARD</span>
              <span className="text-xs font-bold text-rose-400 font-mono">10+</span>
            </div>
          </div>
        </div>
      )
    },
    {
      name: 'GitHub',
      icon: <Github className="h-7 w-7 text-white dark:text-white light:text-slate-800" />,
      url: 'https://github.com/GanapathiRajanG',
      tag: '@GanapathiRajanG',
      color: 'hover:border-slate-500/30 hover:shadow-slate-500/5',
      statLabel: 'Contributions Graph',
      extra: (
        <div className="space-y-3 w-full mt-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 dark:text-gray-400 light:text-slate-500">Repositories</span>
            <span className="font-mono text-white dark:text-white light:text-slate-800 font-bold">15+ Public</span>
          </div>
          {/* Mock Contribution Graph grid */}
          <div className="flex justify-between items-center gap-[2px] p-2 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 rounded-lg border border-slate-800 dark:border-slate-800 light:border-slate-200">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-[2px]">
                {Array.from({ length: 4 }).map((_, j) => {
                  const intensity = (i + j) % 4;
                  let bg = 'bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-200';
                  if (intensity === 1) bg = 'bg-blue-900/60 dark:bg-blue-900/60 light:bg-blue-100';
                  if (intensity === 2) bg = 'bg-blue-600/80 dark:bg-blue-600/80 light:bg-blue-300';
                  if (intensity === 3) bg = 'bg-blue-400 dark:bg-blue-400 light:bg-blue-500';
                  return <div key={j} className={`w-2 h-2 rounded-[1px] ${bg}`}></div>;
                })}
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="h-7 w-7 text-blue-400" />,
      url: 'https://www.linkedin.com/in/ganapathi-rajan-g-5824b2375',
      tag: 'Ganapathi Rajan G',
      color: 'hover:border-blue-400/30 hover:shadow-blue-400/5',
      statLabel: 'Professional Network',
      extra: (
        <div className="space-y-3 w-full mt-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 dark:text-gray-400 light:text-slate-500">Connections</span>
            <span className="font-mono text-white dark:text-white light:text-slate-800 font-bold">500+ Connections</span>
          </div>
          {/* Mock Network nodes */}
          <div className="h-10 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 rounded-lg border border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-around text-[10px] text-brand-secondary font-mono select-none px-2">
            <span>🤝 Placement Ready</span>
            <span className="text-slate-700">|</span>
            <span>💬 Active Learner</span>
          </div>
        </div>
      )
    },
    {
      name: 'SkillRack',
      icon: <Trophy className="h-7 w-7 text-indigo-400" />,
      url: 'http://www.skillrack.com/profile/514912/cc4fbd5a2ad47c9071ce4c131b88e1c7c391e50d',
      tag: 'cse062@sece',
      color: 'hover:border-indigo-400/30 hover:shadow-indigo-400/5',
      statLabel: 'Problem Solving Platform',
      extra: (
        <div className="space-y-3 w-full mt-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 dark:text-gray-400 light:text-slate-500">Solved Problems</span>
            <span className="font-mono text-white dark:text-white light:text-slate-800 font-bold">1700+ Solved</span>
          </div>
          {/* Custom stats bar */}
          <div className="flex items-center space-x-1 justify-center p-2.5 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 rounded-lg border border-slate-800 dark:border-slate-800 light:border-slate-200 text-xs font-semibold text-indigo-400">
            <span>🎓 Sri Eshwar College of Eng</span>
          </div>
        </div>
      )
    },
    {
      name: 'HackerRank',
      icon: <Award className="h-7 w-7 text-emerald-400" />,
      url: 'https://www.hackerrank.com/profile/ganapathirajan_1',
      tag: '@ganapathirajan_1',
      color: 'hover:border-emerald-400/30 hover:shadow-emerald-400/5',
      statLabel: 'Coding Credentials',
      extra: (
        <div className="space-y-3 w-full mt-4">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400 dark:text-gray-400 light:text-slate-500">Skills Verified</span>
            <span className="font-mono text-white dark:text-white light:text-slate-800 font-bold">Problem Solving</span>
          </div>
          {/* HackerRank Stars */}
          <div className="flex items-center space-x-1 justify-center p-2 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 rounded-lg border border-slate-800 dark:border-slate-800 light:border-slate-200">
            <Star className="h-3.5 w-3.5 fill-emerald-400 text-emerald-400" />
            <span className="text-[10px] font-mono font-bold text-emerald-400 ml-1">1-Star | C++ | Bronze Level</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="coding" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-950/20">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-secondary/5 blur-[120px]"></div>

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
            Coding & Professional <span className="text-gradient">Profiles</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch justify-center">
          {profiles.map((profile, idx) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target={profile.url !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`glass-card p-6 border border-slate-800 text-left flex flex-col justify-between cursor-pointer ${profile.color} transition-all duration-300 relative group`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 rounded-xl border border-slate-800 dark:border-slate-800 light:border-slate-200">
                    {profile.icon}
                  </div>
                  {profile.url !== '#' && (
                    <ExternalLink className="h-4 w-4 text-gray-500 group-hover:text-brand-primary transition-colors" />
                  )}
                </div>

                <h3 className="text-lg font-bold text-white dark:text-white light:text-slate-800">{profile.name}</h3>
                <p className="text-xs text-brand-secondary font-mono mt-0.5">{profile.tag}</p>

                {/* Simulated Stats */}
                {profile.extra}
              </div>

              <div className="mt-6 pt-3 border-t border-slate-900 dark:border-slate-900 light:border-slate-200 text-[10px] font-mono text-gray-500 flex justify-between items-center w-full">
                <span>{profile.statLabel}</span>
                <span className="text-brand-primary group-hover:underline">Visit Profile &gt;</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
