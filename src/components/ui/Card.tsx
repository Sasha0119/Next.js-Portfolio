import { HTMLAttributes, ReactNode } from 'react';
import { motion } from 'motion/react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'glass' | 'glow' | 'default';
  hoverEffect?: boolean;
  className?: string;
  delay?: number;
  key?: string | number;
}

export default function Card({
  children,
  variant = 'glass',
  hoverEffect = true,
  className = '',
  delay = 0,
  ...props
}: CardProps) {
  
  const baseStyle = "rounded-xl overflow-hidden border transition-shadow duration-300";
  
  const variants = {
    glass: "glass-panel border-white/5",
    glow: "glass-panel border-[var(--color-accent)]/15 shadow-[0_0_20px_var(--border-glow)]",
    default: "bg-[var(--bg-secondary)] border-gray-800/20"
  };

  const hoverAnimations = hoverEffect ? {
    hover: { 
      y: -4, 
      borderColor: 'rgba(0, 240, 255, 0.3)',
      boxShadow: '0 10px 30px -10px rgba(0, 240, 255, 0.15)',
    }
  } : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hoverEffect ? "hover" : undefined}
      variants={hoverAnimations}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...(props as any)}
    >
      {/* Dynamic scanline element for cyberpunk mode */}
      <div className="absolute inset-0 bg-linear-to-b from-white/1 to-transparent pointer-events-none opacity-40" />
      <div className="relative z-10 p-5">{children}</div>
    </motion.div>
  );
}
