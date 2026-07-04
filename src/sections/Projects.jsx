import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Github, ExternalLink, Code2, FolderGit2 } from 'lucide-react';
import data from '../data/portfolioData.json';

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Dynamically extract categories
  const categories = useMemo(() => {
    const list = new Set(data.projects.map((p) => p.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filter projects based on query and category
  const filteredProjects = useMemo(() => {
    return data.projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="projects" className="relative py-24 px-6 md:px-12 bg-[#0F172A]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            04 . Selected Creations
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Featured Projects
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Toolbar (Search & Category Buttons) */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Search Input */}
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-4 top-3.5 text-slate-500" size={16} />
            <input
              type="text"
              placeholder="Search projects by tech or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_rgba(108,99,255,0.15)] transition-all font-mono"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2.5 p-1 rounded-2xl bg-slate-900/60 border border-slate-800/80 self-stretch md:self-auto justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-slate-800 text-[#22D3EE] border border-slate-700/60 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid Display */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-3xl border border-slate-500/10 shadow-2xl flex flex-col justify-between overflow-hidden group hover:border-[#6C63FF]/30 transition-all duration-300 relative"
              >
                {/* Visual Header Blob */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/5 rounded-bl-[60px] pointer-events-none" />

                {/* Main Card Content */}
                <div className="p-6 md:p-8 space-y-5">
                  {/* Category & Time */}
                  <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-slate-500">
                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/10">
                      <FolderGit2 size={11} />
                      {project.category}
                    </span>
                    <span>{project.duration}</span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl md:text-2xl font-display font-bold text-slate-100 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features Bullet List */}
                  <div className="space-y-1.5 border-t border-slate-500/5 pt-4">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-1">Key Deliverables</span>
                    <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-300">
                      {project.features.slice(0, 4).map((feat, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <span className="text-accent mt-0.5">✦</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-mono px-2 py-1 rounded bg-slate-900/60 border border-slate-800/80 text-[#22D3EE] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Controls / Links */}
                <div className="px-6 md:px-8 py-4 bg-slate-950/40 border-t border-slate-500/5 flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    Code repository
                  </span>
                  
                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-800/40 border border-slate-700/40 hover:bg-[#6C63FF]/20 hover:border-[#6C63FF]/40 text-slate-400 hover:text-white transition-all hover:scale-105 cursor-pointer"
                      title="View GitHub Repository"
                    >
                      <Github size={16} />
                    </a>
                    {project.demo !== "#" && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-slate-800/40 border border-slate-700/40 hover:bg-[#22D3EE]/20 hover:border-[#22D3EE]/40 text-slate-400 hover:text-white transition-all hover:scale-105 cursor-pointer"
                        title="Launch Live Demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty search fallback */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-16 flex flex-col items-center justify-center text-slate-500"
            >
              <Code2 size={48} className="mb-4 text-slate-600" />
              <p className="text-sm font-mono tracking-wide">No matching projects found. Try different filters.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
