import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, GraduationCap, Award } from 'lucide-react';
import data from '../data/portfolioData.json';

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-6 md:px-12 bg-[#0F172A]">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-[#6C63FF]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            02 . Academic Milestones
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Education Timeline
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Path */}
        <div className="relative border-l-2 border-slate-800/80 ml-4 md:ml-6 space-y-12">
          {data.education.map((edu, index) => {
            const isFirst = index === 0;
            return (
              <div key={index} className="relative pl-8 md:pl-12 group">
                {/* Timeline Dot Node */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ type: 'spring', stiffness: 200, delay: index * 0.15 }}
                  className={`absolute -left-[11px] top-1.5 w-[20px] h-[20px] rounded-full border-2 bg-slate-900 flex items-center justify-center transition-all duration-300 z-10 ${
                    isFirst
                      ? 'border-[#22D3EE] shadow-[0_0_12px_rgba(34,211,238,0.5)] bg-[#22D3EE]'
                      : 'border-slate-700 group-hover:border-primary'
                  }`}
                >
                  {isFirst && <div className="w-2.5 h-2.5 bg-[#0F172A] rounded-full" />}
                </motion.div>

                {/* Timeline Card */}
                <motion.div
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="glass-card rounded-2xl p-6 border border-slate-500/10 shadow-xl relative overflow-hidden group-hover:border-primary/20 transition-all duration-300"
                >
                  {/* Decorative glowing gradient for B.Tech (first item) */}
                  {isFirst && (
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/5 rounded-bl-3xl pointer-events-none" />
                  )}

                  {/* Header Title & Date */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <GraduationCap size={16} className={isFirst ? 'text-[#22D3EE]' : 'text-primary'} />
                        <span className="text-xs font-mono font-medium tracking-wider uppercase text-slate-400">
                          {edu.degree}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-display font-bold text-slate-100 group-hover:text-primary transition-colors">
                        {edu.institution}
                      </h3>
                      {edu.branch && (
                        <p className="text-xs text-slate-400 font-mono mt-1 font-semibold">
                          Branch: {edu.branch}
                        </p>
                      )}
                    </div>

                    {/* Date Tag */}
                    <div className="flex items-center text-xs font-mono font-bold text-slate-400 bg-slate-900/60 border border-slate-800/80 px-3 py-1 rounded-xl self-start">
                      <Calendar size={13} className="mr-1.5 text-primary" />
                      <span>{edu.duration}</span>
                    </div>
                  </div>

                  {/* Info Row: Location & Grade */}
                  <div className="flex flex-wrap items-center gap-4 mt-6 text-xs text-slate-400 border-t border-slate-500/5 pt-4">
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-1.5 text-slate-500" />
                      <span>{edu.location}</span>
                    </div>
                    {edu.cgpa && (
                      <div className="flex items-center">
                        <Award size={14} className="mr-1.5 text-amber-500" />
                        <span className="font-semibold text-slate-300">
                          Grade: {edu.cgpa === "9.5" || edu.cgpa === "9.8" ? `${edu.cgpa} / 10 (GPA)` : `${edu.cgpa} CGPA`}
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
