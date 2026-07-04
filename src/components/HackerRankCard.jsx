import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Terminal, ShieldCheck, ExternalLink } from 'lucide-react';
import data from '../data/portfolioData.json';

export default function HackerRankCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6 }}
      className="glass-card rounded-2xl p-6 border border-slate-500/10 relative overflow-hidden shadow-2xl w-full max-w-md mx-auto group hover:border-[#22D3EE]/30 transition-all duration-300"
    >
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#22D3EE]/5 rounded-full blur-2xl group-hover:bg-[#22D3EE]/10 transition-all duration-300" />
      <div className="absolute -left-4 -bottom-4 w-20 h-20 bg-[#6C63FF]/5 rounded-full blur-2xl group-hover:bg-[#6C63FF]/10 transition-all duration-300" />

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center space-x-3.5">
          <div className="p-2.5 rounded-xl bg-[#2C9F5A]/15 border border-[#2C9F5A]/25 text-[#2C9F5A]">
            <Terminal size={22} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-400 font-mono">HackerRank Profile</h4>
            <h3 className="text-lg font-bold text-slate-100 font-display">@paidikalamamatha</h3>
          </div>
        </div>
        <span className="text-[10px] font-mono font-medium px-2 py-1 rounded bg-[#2C9F5A]/10 border border-[#2C9F5A]/20 text-[#2C9F5A] tracking-wider uppercase">
          Verified User
        </span>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Problem Solving</span>
          <div className="flex items-center text-amber-400 font-semibold text-sm">
            <Award size={15} className="mr-1" />
            <span>5 Star Badge</span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Certifications</span>
          <div className="flex items-center text-[#22D3EE] font-semibold text-sm">
            <ShieldCheck size={15} className="mr-1" />
            <span>Python & SQL</span>
          </div>
        </div>
      </div>

      {/* Skill Streaks / Star Badges */}
      <div className="space-y-3.5 mb-6">
        <h5 className="text-[11px] font-mono uppercase tracking-widest text-slate-500">Earned Badges</h5>
        <div className="grid grid-cols-3 gap-2.5">
          <div className="flex flex-col items-center p-2 rounded-lg bg-slate-900/30 border border-slate-800/40 text-slate-300">
            <Code2 size={18} className="text-amber-500 mb-1" />
            <span className="text-[10px] font-medium font-mono text-slate-300">Python</span>
            <span className="text-[9px] text-amber-500/80">Gold</span>
          </div>
          <div className="flex flex-col items-center p-2 rounded-lg bg-slate-900/30 border border-slate-800/40 text-slate-300">
            <Code2 size={18} className="text-amber-500 mb-1" />
            <span className="text-[10px] font-medium font-mono text-slate-300">SQL</span>
            <span className="text-[9px] text-amber-500/80">Gold</span>
          </div>
          <div className="flex flex-col items-center p-2 rounded-lg bg-slate-900/30 border border-slate-800/40 text-slate-300">
            <Code2 size={18} className="text-slate-400 mb-1" />
            <span className="text-[10px] font-medium font-mono text-slate-300">Java</span>
            <span className="text-[9px] text-slate-400/80">Silver</span>
          </div>
        </div>
      </div>

      {/* Profile CTA */}
      <a
        href={data.personal.socials.hackerrank}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center py-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-200 hover:bg-[#2C9F5A]/10 hover:border-[#2C9F5A]/40 hover:text-white transition-all text-xs font-semibold cursor-pointer group-hover:shadow-lg"
      >
        <span>View HackerRank Credentials</span>
        <ExternalLink size={14} className="ml-1.5 opacity-60 group-hover:opacity-100 transition-opacity" />
      </a>
    </motion.div>
  );
}
