import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function InteractiveCursor() {
  const [visible, setVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const coreXSpring = useSpring(cursorX, { damping: 20, stiffness: 350 });
  const coreYSpring = useSpring(cursorY, { damping: 20, stiffness: 350 });

  const glowXSpring = useSpring(cursorX, { damping: 45, stiffness: 100 });
  const glowYSpring = useSpring(cursorY, { damping: 45, stiffness: 100 });

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    const handleLinkHover = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('clickable')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseover', handleLinkHover);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleLinkHover);
    };
  }, [visible, cursorX, cursorY]);

  if (!visible) return null;

  return (
    <>
      {/* Outer Cursor Glow Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-50 mix-blend-screen hidden md:block"
        animate={{
          scale: isHovered ? 1.6 : 1,
          borderColor: isHovered ? 'rgba(34, 211, 238, 0.8)' : 'rgba(108, 99, 255, 0.4)',
          backgroundColor: isHovered ? 'rgba(34, 211, 238, 0.1)' : 'rgba(108, 99, 255, 0)'
        }}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
      />
      {/* Inner Glowing Core Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none z-50 hidden md:block"
        animate={{
          scale: isHovered ? 0.6 : 1,
          backgroundColor: isHovered ? '#22D3EE' : '#6C63FF'
        }}
        style={{
          x: coreXSpring,
          y: coreYSpring,
          translateX: 11,
          translateY: 11
        }}
      />
      {/* Background Ambient Light Follower */}
      <motion.div
        className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-primary/8 via-secondary/8 to-accent/8 blur-[100px] pointer-events-none z-[-10] transform-gpu"
        style={{
          x: glowXSpring,
          y: glowYSpring,
          translateX: -250 + 16,
          translateY: -250 + 16
        }}
      />
    </>
  );
}
