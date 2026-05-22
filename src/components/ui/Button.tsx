import { ButtonHTMLAttributes, ReactNode, MouseEvent } from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'glow' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  isMono?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  isMono = false,
  ...props
}: ButtonProps) {
  
  // Custom theme dependent colors parsed at element level
  const baseStyle = "relative inline-flex items-center justify-center font-medium rounded-lg overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)] disabled:opacity-50 disabled:pointer-events-none select-none";
  
  const variants = {
    primary: "bg-[var(--color-accent)] text-[var(--bg-primary)] hover:brightness-110 shadow-lg shadow-[var(--color-glow)]/20",
    secondary: "border border-gray-600/30 text-[var(--text-primary)] bg-white/5 hover:bg-white/10 hover:border-white/20 backdrop-blur-sm",
    glow: "border border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-accent)]/5 hover:bg-[var(--color-accent)]/15 hover:shadow-[0_0_15px_var(--color-glow)]",
    ghost: "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base"
  };

  const fonts = isMono ? "font-mono" : "font-display";

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${fonts} ${className}`}
      {...(props as any)}
    >
      {/* Decorative cyber corner accent for glow buttons */}
      {variant === 'glow' && (
        <>
          <span className="absolute top-0 left-0 w-1 h-1 bg-[var(--color-accent)]" />
          <span className="absolute bottom-0 right-0 w-1 h-1 bg-[var(--color-accent)]" />
        </>
      )}
      <span className="relative z-10 flex items-center gap-1.5">{children}</span>
    </motion.button>
  );
}
