import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cloud, Award } from 'lucide-react';
import data from '../data/portfolioData.json';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 px-6 md:px-12 bg-slate-900/30">
      {/* Ambient background light */}
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            06 . Validated Credentials
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Certifications
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Certification Cards Grid */}
        <div className="space-y-8">
          {data.certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl border border-slate-500/10 shadow-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start relative group hover:border-[#6C63FF]/30 transition-all duration-300"
            >
              {/* Outer corner visual beam */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/5 rounded-bl-3xl pointer-events-none" />

              {/* Visual Badge/Emblem Container */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-amber-500 flex items-center justify-center shrink-0 self-center md:self-start shadow-inner">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <Cloud size={38} className="text-[#22D3EE]/20 absolute" />
                  <Award size={28} className="text-amber-500 relative z-10" />
                </div>
              </div>

              {/* Certificate content */}
              <div className="space-y-4 flex-1">
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-500 tracking-widest uppercase">
                    Verified Issuer: {cert.issuer}
                  </span>
                  <h3 className="text-xl font-display font-bold text-slate-100 mt-1">
                    {cert.title}
                  </h3>
                </div>

                <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                  {cert.description}
                </p>

                {/* Sub-skills grid list */}
                <div className="space-y-2 border-t border-slate-500/5 pt-4">
                  <span className="text-[10px] font-mono font-bold text-slate-500 tracking-widest uppercase block mb-1">
                    Skills Covered
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="flex items-center text-xs font-mono font-medium px-3 py-1 rounded-xl bg-slate-800/40 border border-slate-700/50 text-[#22D3EE]"
                      >
                        <ShieldCheck size={12} className="mr-1 text-emerald-400" />
                        {skill}
                      </span>
                    ))}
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
