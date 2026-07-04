import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import data from '../data/portfolioData.json';

export default function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15
  });

  return (
    <section ref={ref} className="py-16 px-6 md:px-12 bg-[#0F172A] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[150px] rounded-full bg-primary/5 blur-[120px] pointer-events-none z-[-10] transform-gpu" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="glass-card rounded-3xl p-8 md:p-10 border border-slate-500/10 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center text-center">
            {data.stats.map((stat, index) => {
              const isCGPA = stat.label.toLowerCase() === 'cgpa';
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="space-y-2 group"
                >
                  {/* Number Stat */}
                  <div className="text-3xl md:text-4xl font-display font-black text-gradient flex items-center justify-center">
                    {inView ? (
                      isCGPA ? (
                        // CGPA is a decimal, let's configure decimal places
                        <CountUp end={stat.value} decimals={1} duration={2.5} />
                      ) : (
                        <CountUp end={stat.value} duration={2.5} />
                      )
                    ) : (
                      <span>0</span>
                    )}
                    <span className="text-[#22D3EE] font-black ml-0.5">{stat.suffix}</span>
                  </div>

                  {/* Label */}
                  <div className="text-[10px] md:text-xs font-mono font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
