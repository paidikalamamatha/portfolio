import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Compass, Home } from 'lucide-react';

export default function NotFound() {
  const canvasRef = useRef(null);

  // Simple floating space stars particle background for 404
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frameId;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 70 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 1.5,
      speed: Math.random() * 0.3 + 0.1
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        s.y -= s.speed;
        if (s.y < 0) {
          s.y = h;
          s.x = Math.random() * w;
        }
      });
      frameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-[#0F172A] px-6 text-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Decorative ambient glowing center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-rose-500/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 space-y-6 max-w-md w-full">
        {/* Animated Compass Icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
          className="mx-auto w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-rose-500 flex items-center justify-center shadow-lg"
        >
          <Compass size={32} />
        </motion.div>

        {/* 404 Heading */}
        <div className="space-y-2">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-7xl md:text-8xl font-display font-black text-rose-500 tracking-tighter"
          >
            404
          </motion.h1>
          <h2 className="text-xl md:text-2xl font-display font-bold text-slate-200">
            TRANSMISSION TERMINATED
          </h2>
        </div>

        {/* Excerpt */}
        <p className="text-slate-400 text-xs md:text-sm font-mono leading-relaxed max-w-sm mx-auto">
          The requested coordinate lies beyond mapped sectors or has drifted out of orbit. Please reset your navigational systems.
        </p>

        {/* Navigation CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="/"
            className="w-full sm:w-auto flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-primary text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(244,63,94,0.4)] transition-all cursor-pointer"
          >
            <Home size={16} className="mr-2" />
            <span>Return to Orbit</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
