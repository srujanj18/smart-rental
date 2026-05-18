import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  key?: React.Key;
}

export const GlassCard = ({ children, className, hover = true }: CardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.01 } : {}}
      className={cn(
        "bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-xl",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const AnimatedButton = ({ 
  children, 
  className, 
  onClick, 
  variant = 'primary',
  disabled = false,
  key
}: { 
  children: React.ReactNode; 
  className?: string; 
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  disabled?: boolean;
  key?: React.Key;
}) => {
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-500/25",
    secondary: "bg-white/10 backdrop-blur-md text-white hover:bg-white/20",
    outline: "border border-indigo-600 text-indigo-600 hover:bg-indigo-50 leading-none",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100"
  };

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "px-6 py-3 rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
    >
      {children}
    </motion.button>
  );
};

export const Section = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn("py-16 px-6 max-w-7xl mx-auto w-full", className)}
    >
      {children}
    </motion.section>
  );
};
