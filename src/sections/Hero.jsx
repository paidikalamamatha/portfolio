import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, ArrowRight, Download } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import data from '../data/portfolioData.json';

const HackerRankIcon = ({ size = 20 }) => (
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

export default function Hero() {
  const canvasRef = useRef(null);

  // HTML5 Canvas Floating Particles Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000)); // Adaptive count

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2 + 1;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(108, 99, 255, ${this.alpha})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#6C63FF';
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const typingSequences = data.personal.subtitles.flatMap((subtitle) => [
    subtitle,
    1500
  ]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-6 md:px-12 overflow-hidden bg-[#0F172A]"
    >
      {/* Dynamic particles background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[-10] transform-gpu" />

      {/* Futuristic animated background blobs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow pointer-events-none z-[-10] transform-gpu" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-accent/5 blur-[120px] animate-pulse-glow pointer-events-none z-[-10] transform-gpu" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Intro Text Column */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center self-center lg:self-start px-3 py-1 rounded-full bg-primary/15 border border-primary/25 text-primary text-xs font-mono tracking-widest uppercase"
          >
            🚀 Portfolio Website
          </motion.div>

          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-slate-100 tracking-tight"
            >
              Hi, I'm <br className="sm:hidden" />
              <span className="text-gradient font-black">{data.personal.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xl md:text-2xl font-mono text-slate-400 h-10 flex items-center justify-center lg:justify-start"
            >
              <TypeAnimation
                sequence={typingSequences}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-[#22D3EE] font-bold"
              />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-slate-400 text-base md:text-lg max-w-lg leading-relaxed mx-auto lg:mx-0"
          >
            {data.personal.heroTagline}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={handleContactClick}
              className="w-full sm:w-auto flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(108,99,255,0.4)] transition-all cursor-pointer group"
            >
              <span>Get in Touch</span>
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={data.personal.resumeUrl}
              download
              className="w-full sm:w-auto flex items-center justify-center px-6 py-3 rounded-xl bg-slate-900/60 border border-slate-700/60 hover:bg-slate-800/80 hover:border-slate-600 text-slate-300 hover:text-white font-semibold text-sm transition-all cursor-pointer shadow-md"
            >
              <Download size={16} className="mr-2" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Socials Connection */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center justify-center lg:justify-start space-x-4 pt-4"
          >
            <span className="text-xs text-slate-500 font-mono tracking-widest uppercase">Connect:</span>
            <div className="flex space-x-3.5">
              <a
                href={data.personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/40 hover:bg-slate-800/80 text-slate-400 hover:text-white transition-all hover:scale-105"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href={data.personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/40 hover:bg-slate-800/80 text-slate-400 hover:text-white transition-all hover:scale-105"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={data.personal.socials.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/40 hover:bg-slate-800/80 text-slate-400 hover:text-white transition-all hover:scale-105"
                aria-label="HackerRank Profile"
              >
                <HackerRankIcon size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Mockup Terminal Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center perspective-1000 hidden sm:flex"
        >
          <Tilt
            perspective={800}
            glareEnable={true}
            glareMaxOpacity={0.15}
            glareColor="#22D3EE"
            glarePosition="all"
            className="w-full max-w-sm"
          >
            <div className="glass-card rounded-2xl border border-slate-500/10 overflow-hidden shadow-2xl relative">
              {/* Terminal Title Bar */}
              <div className="bg-slate-950/60 px-4 py-3 flex items-center justify-between border-b border-slate-500/10">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-[10px] font-mono text-slate-500 select-none">mamatha_paidikala.py</span>
                <div className="w-10" />
              </div>

              {/* Terminal Code Content */}
              <div className="p-5 font-mono text-[11px] md:text-xs leading-relaxed text-slate-300 bg-slate-950/30">
                <p className="text-slate-500"># Computational Profile</p>
                <p>
                  <span className="text-[#6C63FF]">import</span> dev_engine <span className="text-[#6C63FF]">as</span> me
                </p>
                <p className="mt-2.5">
                  developer = me.Profile(
                </p>
                <p className="pl-4">
                  name=<span className="text-emerald-400">"{data.personal.name}"</span>,
                </p>
                <p className="pl-4">
                  role=<span className="text-emerald-400">"Computer Science CSE"</span>,
                </p>
                <p className="pl-4">
                  cgpa=<span className="text-amber-400">{data.about.cgpa}</span>,
                </p>
                <p className="pl-4">
                  status=<span className="text-emerald-400">"Actively Coding"</span>
                </p>
                <p>
                  )
                </p>
                <p className="mt-2.5 text-slate-500"># Core Competencies</p>
                <p>
                  skills = [
                </p>
                <div className="pl-4 text-[#22D3EE]">
                  {data.about.interests.slice(0, 5).map((interest, index) => (
                    <span key={interest}>
                      "{interest}"{index < 4 ? ', ' : ''}
                    </span>
                  ))}
                  ...
                </div>
                <p>
                  ]
                </p>
                <p className="mt-2.5">
                  developer.compile_pipeline()
                </p>
                <p className="text-[#22D3EE] mt-1.5 animate-pulse">
                  &gt; [SYSTEM] Execution Successful.
                </p>
              </div>
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
