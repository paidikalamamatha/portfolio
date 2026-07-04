import React from 'react';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, ChevronRight, GraduationCap } from 'lucide-react';
import data from '../data/portfolioData.json';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="about" className="relative py-24 px-6 md:px-12 bg-slate-900/30">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none z-[-10] transform-gpu" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            01 . Personal Dossier
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            About Me
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Text and CGPA column */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl p-6 md:p-8 border border-slate-500/10 shadow-xl"
            >
              <h3 className="text-xl font-display font-bold text-slate-200 mb-4 flex items-center">
                <GraduationCap className="text-[#6C63FF] mr-2" size={22} />
                <span>Academic Overview</span>
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6">
                {data.about.bio}
              </p>

              {/* Career Goal */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start space-x-3.5">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                  <Target size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider mb-1 font-semibold">Career Goal</h4>
                  <p className="text-xs md:text-sm text-slate-300 font-medium">
                    {data.about.careerGoal}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Primary Interests tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card rounded-2xl p-6 border border-slate-500/10"
            >
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4 font-bold">Fields of Study</h4>
              <div className="flex flex-wrap gap-2.5">
                {data.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="flex items-center text-xs font-mono font-medium px-3 py-1.5 rounded-xl bg-slate-800/40 border border-slate-700/50 text-[#22D3EE]"
                  >
                    <ChevronRight size={12} className="mr-0.5 text-primary" />
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Gauges and WHY HIRE ME column */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {/* Visual CGPA Gauge Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl p-6 border border-slate-500/10 shadow-xl flex items-center justify-between group"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Cumulative Index</span>
                <h4 className="text-lg font-bold text-slate-100 font-display">B.Tech CGPA</h4>
                <p className="text-xs text-slate-400 max-w-[150px] leading-relaxed">
                  Consistently maintained at RGMCET.
                </p>
              </div>

              {/* Circular Gauge */}
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Outer Background Circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    className="stroke-slate-800"
                    strokeWidth="8"
                  />
                  {/* Progress Circle */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    className="stroke-[#6C63FF]"
                    strokeWidth="8"
                    strokeDasharray="251.2"
                    initial={{ strokeDashoffset: 251.2 }}
                    whileInView={{ strokeDashoffset: 251.2 - (251.2 * parseFloat(data.about.cgpa)) / 10 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-xl font-display font-black text-white">{data.about.cgpa}</span>
                  <span className="text-[9px] text-slate-500 font-semibold tracking-tighter uppercase font-mono">Scale 10</span>
                </div>
              </div>
            </motion.div>

            {/* Why Hire Me Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-2 font-bold px-1">Why Hire Me</h4>
              
              {data.about.whyHireMe.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  className="glass-card rounded-xl p-4 border border-slate-500/10 shadow-md flex space-x-3.5 hover:border-primary/20 transition-all"
                >
                  <div className="mt-0.5 text-[#22D3EE] shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-200 font-display mb-1">{item.title}</h5>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
