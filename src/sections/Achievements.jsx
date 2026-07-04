import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Timer, Users2, Code } from 'lucide-react';
import data from '../data/portfolioData.json';

const iconMap = [Users2, Timer, Code];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 px-6 md:px-12 bg-[#0F172A]">
      {/* Decorative gradient lights */}
      <div className="absolute top-1/3 left-1/3 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            07 . Special Recognitions
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Achievements
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Achievements Showcase */}
        <div className="space-y-8">
          {data.achievements.map((ach) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl border border-slate-500/10 shadow-2xl p-6 md:p-10 relative overflow-hidden group hover:border-[#22D3EE]/20 transition-all duration-300"
            >
              {/* Background ambient lighting element */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#22D3EE]/5 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                {/* Visual Icon Badge */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/20 to-primary/10 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0 shadow-lg">
                  <Trophy size={32} className="animate-pulse" />
                </div>

                {/* Info and stats */}
                <div className="space-y-6 flex-1 w-full">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-500 tracking-widest uppercase">
                      Hackathon Participant
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-black text-slate-100 mt-1">
                      {ach.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-1 font-semibold">
                      {ach.role}
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-500/5 pt-6 w-full">
                    {ach.focus.map((item, idx) => {
                      const Icon = iconMap[idx] || Code;
                      return (
                        <div
                          key={item}
                          className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex flex-col items-center text-center space-y-2.5 group/item hover:border-primary/20 transition-colors"
                        >
                          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary group-hover/item:text-white group-hover/item:bg-primary transition-all">
                            <Icon size={16} />
                          </div>
                          <span className="text-xs font-semibold text-slate-300">
                            {item}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
