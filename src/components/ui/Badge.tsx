import { HTMLAttributes, ReactNode } from 'react';
import { motion } from 'motion/react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'glowing';
  className?: string;
}

export default function Badge({
  children,
  variant = 'primary',
  className = '',
  ...props
}: BadgeProps) {
  
  const baseStyle = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium select-none border tracking-wider uppercase";
  
  const variants = {
    primary: "bg-[var(--color-accent)]/10 text-[var(--color-accent)] border-[var(--color-accent)]/20",
    secondary: "bg-[var(--color-accent-secondary)]/10 text-[var(--color-accent-secondary)] border-[var(--color-accent-secondary)]/20",
    outline: "bg-transparent text-[var(--text-secondary)] border-gray-650/40 hover:border-white/20 hover:text-[var(--text-primary)] transition-all",
    glowing: "bg-[var(--color-accent)]/15 text-[var(--color-accent)] border-[var(--color-accent)]/30 shadow-[0_0_8px_var(--border-glow)] animate-pulse"
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...(props as any)}
    >
      <span className="w-1 h-1 rounded-full mr-1.5 bg-current" />
      {children}
    </motion.span>
  );
}
