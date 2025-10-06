import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-gray-900/30 border border-purple-500/20 rounded-2xl p-8 backdrop-blur-md card-glow ${className}`}>
      {children}
    </div>
  );
}
