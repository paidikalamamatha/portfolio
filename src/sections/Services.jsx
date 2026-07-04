import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BarChart3, Cloud, Laptop } from 'lucide-react';
import data from '../data/portfolioData.json';

const iconMap = {
  Code2: Code2,
  BarChart3: BarChart3,
  Cloud: Cloud,
  Laptop: Laptop
};

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="services" className="relative py-24 px-6 md:px-12 bg-slate-900/30">
      {/* Decorative gradient background lights */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            05 . Service Domains
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Core Offerings
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {data.services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Code2;
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="glass-card rounded-2xl p-6 border border-slate-500/10 shadow-2xl flex flex-col justify-between overflow-hidden relative group hover:border-[#22D3EE]/30 transition-all duration-300"
              >
                {/* Glow effects */}
                <div
                  className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none ${
                    isEven ? 'bg-[#6C63FF]' : 'bg-[#22D3EE]'
                  }`}
                />

                <div className="space-y-5 relative z-10">
                  {/* Icon Wrapper */}
                  <div
                    className={`inline-flex p-3.5 rounded-2xl border transition-all ${
                      isEven
                        ? 'bg-[#6C63FF]/10 border-[#6C63FF]/20 text-[#6C63FF] group-hover:bg-[#6C63FF]/20'
                        : 'bg-[#22D3EE]/10 border-[#22D3EE]/20 text-[#22D3EE] group-hover:bg-[#22D3EE]/20'
                    }`}
                  >
                    <IconComponent size={24} />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-display font-bold text-slate-100 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Accent border bar */}
                <div
                  className={`w-full h-1 mt-6 rounded-full transition-all duration-300 ${
                    isEven ? 'bg-[#6C63FF]/30 group-hover:bg-[#6C63FF]' : 'bg-[#22D3EE]/30 group-hover:bg-[#22D3EE]'
                  }`}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
