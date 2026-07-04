import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Network, Cloud, Settings } from 'lucide-react';
import SkillsRadar from '../components/SkillsRadar';
import data from '../data/portfolioData.json';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('languages');

  const tabs = [
    { id: 'languages', label: 'Programming & Web', icon: Code2 },
    { id: 'structures', label: 'Data Structures', icon: Network },
    { id: 'cloud', label: 'Cloud & Databases', icon: Cloud },
    { id: 'tools', label: 'Analytics & Tools', icon: Settings }
  ];

  // Helper to fetch skills by tab
  const getSkillsForTab = () => {
    switch (activeTab) {
      case 'languages':
        return [...data.skills.programming, ...data.skills.web];
      case 'structures':
        return data.skills.dataStructures;
      case 'cloud':
        return [...data.skills.cloud, ...data.skills.databases];
      case 'tools':
        return [...data.skills.analytics, ...data.skills.devTools];
      default:
        return [];
    }
  };

  const currentSkills = getSkillsForTab();

  return (
    <section id="skills" className="relative py-24 px-6 md:px-12 bg-slate-900/30">
      {/* Glow ambient background lights */}
      <div className="absolute bottom-1/4 left-0 w-[350px] h-[350px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            03 . Technical Armament
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Skills & Abilities
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Grid Layout: Tabs & Progress vs Radar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Category Tabs & Skills List */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            {/* Category Tabs Header */}
            <div className="flex flex-wrap gap-2.5 p-1.5 rounded-2xl bg-slate-900/60 border border-slate-800/80">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                    }`}
                  >
                    <Icon size={14} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content: Skills Grid */}
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-slate-500/10 min-h-[380px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                >
                  {currentSkills.map((skill, index) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-medium text-slate-200 tracking-wide">{skill.name}</span>
                        <span className="font-mono text-slate-400">{skill.level}%</span>
                      </div>
                      
                      {/* Custom styled progress bar */}
                      <div className="w-full h-1.5 bg-slate-800/60 rounded-full overflow-hidden relative border border-slate-800/20">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.05 }}
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Skills Radar Chart */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className="w-full max-w-sm">
              <SkillsRadar />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
