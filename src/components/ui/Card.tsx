import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
}

export default function Card({ children, className = '', glass = true }: CardProps) {
  return (
    <div className={`${glass ? 'glass' : 'bg-white rounded-3xl shadow-xl'} p-6 ${className}`}>
      {children}
    </div>
  );
}

