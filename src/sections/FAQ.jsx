import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import data from '../data/portfolioData.json';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="relative py-24 px-6 md:px-12 bg-[#0F172A]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] rounded-full bg-[#6C63FF]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            09 . Inquiry Node
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {data.faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-2xl border border-slate-500/10 overflow-hidden shadow-md"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center px-6 py-4.5 text-left text-slate-200 hover:text-slate-100 hover:bg-slate-800/20 transition-all cursor-pointer font-display font-bold text-sm md:text-base gap-4"
                >
                  <div className="flex items-center space-x-3">
                    <HelpCircle size={16} className="text-[#22D3EE] shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  <div className="p-1 rounded-lg bg-slate-900/60 border border-slate-800/80 text-slate-400 shrink-0">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {/* Accordion Content Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden bg-slate-950/20 border-t border-slate-500/5"
                    >
                      <div className="px-6 py-5 text-xs md:text-sm text-slate-400 leading-relaxed font-mono">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
