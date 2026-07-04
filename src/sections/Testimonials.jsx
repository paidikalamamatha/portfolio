import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import data from '../data/portfolioData.json';

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 px-6 md:px-12 bg-slate-900/30">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] rounded-full bg-[#6C63FF]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            10 . Endorsements Node
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Recommendations
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Testimonials Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {data.testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl border border-slate-500/10 shadow-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group hover:border-[#22D3EE]/20 transition-all duration-300"
            >
              {/* Quotation Icon Decor */}
              <div className="absolute top-4 right-4 text-slate-800 dark:text-slate-800/40 select-none group-hover:text-primary/10 transition-colors">
                <Quote size={56} className="transform rotate-180" />
              </div>

              {/* Quote Content */}
              <div className="space-y-4 relative z-10 flex-1 flex flex-col justify-between">
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-mono italic">
                  "{test.quote}"
                </p>

                {/* Author Info */}
                <div className="flex items-center space-x-3 pt-6 border-t border-slate-500/5 mt-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold font-display text-sm">
                    {test.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100 font-display">
                      {test.author}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-mono font-semibold">
                      {test.title}
                    </p>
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
