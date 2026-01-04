import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'gradient';
}

export function Card({ children, className, variant = 'default' }: CardProps) {
  const baseStyles =
    'rounded-2xl p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]';

  const variants = {
    default:
      'bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-cyan-500/20 shadow-lg shadow-cyan-500/5 hover:shadow-cyan-500/10',
    gradient:
      'bg-gradient-to-br from-cyan-500/15 via-purple-500/15 to-pink-500/15 backdrop-blur-xl border border-cyan-500/30 shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:border-cyan-400/40',
  };

  return (
    <div className={clsx(baseStyles, variants[variant], className)}>
      {children}
    </div>
  );
}

