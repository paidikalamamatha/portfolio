import React from 'react';
import { Github, Linkedin, ArrowUp } from 'lucide-react';
import data from '../data/portfolioData.json';

const HackerRankIcon = ({ size = 18 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-3.115 17h-1.635v-10h1.635v3.525h6.23v-3.525h1.635v10h-1.635v-4.821h-6.23v4.821z" />
  </svg>
);

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-500/10 bg-[#0F172A] py-12 px-6 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 relative z-10">
        {/* Brand/Logo */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-display font-black tracking-widest text-gradient mb-1">
            &lt;{data.personal.name.split(' ').pop()} /&gt;
          </h3>
          <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
            Transforming ideas into intelligent software and meaningful data insights.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center space-x-4">
          <a
            href={data.personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-primary/20 hover:border-primary/50 text-slate-400 hover:text-white transition-all shadow-md"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href={data.personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-secondary/20 hover:border-secondary/50 text-slate-400 hover:text-white transition-all shadow-md"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={data.personal.socials.hackerrank}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-accent/20 hover:border-accent/50 text-slate-400 hover:text-white transition-all shadow-md"
            aria-label="HackerRank Profile"
          >
            <HackerRankIcon size={18} />
          </a>
        </div>

        {/* Copyright & Scroll Top */}
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 text-xs text-slate-500">
          <span>&copy; {currentYear} Paidikala Mamatha. All rights reserved.</span>
          <button
            onClick={handleScrollTop}
            className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:bg-[#6C63FF] hover:border-[#6C63FF] text-slate-400 hover:text-white transition-all cursor-pointer shadow-md group"
            aria-label="Back to Top"
          >
            <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
