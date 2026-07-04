import React from 'react';
import { motion } from 'framer-motion';

const SKILLS_DATA = [
  { subject: 'Programming', value: 90, fullMark: 100 },
  { subject: 'Data Structures', value: 80, fullMark: 100 },
  { subject: 'Databases', value: 78, fullMark: 100 },
  { subject: 'Cloud Computing', value: 80, fullMark: 100 },
  { subject: 'Data Analytics', value: 85, fullMark: 100 },
  { subject: 'Web Dev', value: 85, fullMark: 100 }
];

export default function SkillsRadar() {
  const width = 320;
  const height = 300;
  const cx = width / 2;
  const cy = height / 2;
  const r = 90; // Radar radius
  const levelsCount = 5; // Concentric rings count
  const sides = SKILLS_DATA.length;

  // Calculate coordinates for vertices at a given radius
  const getCoordinates = (radiusValue) => {
    return Array.from({ length: sides }).map((_, i) => {
      const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
      const x = cx + radiusValue * Math.cos(angle);
      const y = cy + radiusValue * Math.sin(angle);
      return { x, y };
    });
  };

  // Concentric polygon grids
  const gridLevels = Array.from({ length: levelsCount }).map((_, i) => {
    const levelRadius = (r / levelsCount) * (i + 1);
    const coords = getCoordinates(levelRadius);
    const pathString = coords.map((c, index) => `${index === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ') + ' Z';
    return { pathString, radius: levelRadius };
  });

  // Calculate coordinates for the actual skills value polygon
  const skillCoords = SKILLS_DATA.map((skill, i) => {
    const valueRatio = skill.value / skill.fullMark;
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
    const x = cx + r * valueRatio * Math.cos(angle);
    const y = cy + r * valueRatio * Math.sin(angle);
    return { x, y, name: skill.subject, value: skill.value };
  });

  const skillPathString = skillCoords.map((c, index) => `${index === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ') + ' Z';

  // Get labels coordinates
  const labelDistance = r + 24;
  const labelCoords = SKILLS_DATA.map((skill, i) => {
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
    const x = cx + labelDistance * Math.cos(angle);
    const y = cy + labelDistance * Math.sin(angle);
    
    // Adjust text alignment based on angle position
    let textAnchor = 'middle';
    if (Math.cos(angle) > 0.1) textAnchor = 'start';
    else if (Math.cos(angle) < -0.1) textAnchor = 'end';

    return { x, y, textAnchor, name: skill.subject };
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-2xl p-6 border border-slate-500/10 shadow-2xl flex flex-col items-center justify-center relative group overflow-hidden w-full max-w-sm mx-auto"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />
      
      <h4 className="text-sm font-semibold text-slate-400 font-mono self-start mb-4 uppercase tracking-wider">
        Core Capabilities
      </h4>

      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="overflow-visible select-none">
        {/* Concentric rings / level indicators */}
        {gridLevels.map((level, i) => (
          <path
            key={i}
            d={level.pathString}
            fill="none"
            className="stroke-slate-700/40 dark:stroke-slate-800/80"
            strokeWidth="1"
          />
        ))}

        {/* Outer radial lines */}
        {getCoordinates(r).map((coord, i) => (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={coord.x}
            y2={coord.y}
            className="stroke-slate-700/40 dark:stroke-slate-800/80"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        ))}

        {/* Skills filled area polygon */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.8 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          d={skillPathString}
          fill="url(#radarGradient)"
          className="stroke-[#6C63FF] dark:stroke-[#22D3EE]"
          strokeWidth="2"
        />

        {/* Data points (dots) */}
        {skillCoords.map((coord, i) => (
          <g key={i}>
            <motion.circle
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.1, type: 'spring' }}
              cx={coord.x}
              cy={coord.y}
              r="4.5"
              className="fill-[#22D3EE] stroke-[#0F172A]"
              strokeWidth="1.5"
            />
            {/* Value popups on hover */}
            <circle
              cx={coord.x}
              cy={coord.y}
              r="12"
              fill="transparent"
              className="cursor-pointer"
            />
          </g>
        ))}

        {/* Axis labels */}
        {labelCoords.map((label, i) => (
          <text
            key={i}
            x={label.x}
            y={label.y + 4} // offset alignment
            textAnchor={label.textAnchor}
            className="fill-slate-400 dark:fill-slate-300 font-mono text-[10px] md:text-[11px] font-semibold uppercase tracking-wider"
          >
            {label.name}
          </text>
        ))}

        {/* Gradients declaration */}
        <defs>
          <radialGradient id="radarGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.1" />
            <stop offset="70%" stopColor="#4F46E5" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.55" />
          </radialGradient>
        </defs>
      </svg>

      {/* Legend */}
      <div className="flex justify-between items-center w-full mt-4 border-t border-slate-500/10 pt-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
        <span>Min: 0%</span>
        <div className="flex items-center">
          <span className="inline-block w-2.5 h-2.5 bg-gradient-to-r from-primary to-accent rounded-full mr-1.5" />
          <span>Mamatha's Index</span>
        </div>
        <span>Max: 100%</span>
      </div>
    </motion.div>
  );
}
