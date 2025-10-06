import type { ReactNode } from 'react';

interface TeamCardProps {
  name: string;
  role: string;
  description: string;
  icon: ReactNode;
}

export default function TeamCard({ name, role, description, icon }: TeamCardProps) {
  return (
    <div className="bg-gray-900/40 border border-purple-500/20 rounded-2xl p-8 text-center flex flex-col items-center backdrop-blur-sm card-glow">
      <div className="w-24 h-24 rounded-full bg-purple-600 flex items-center justify-center mb-6 shadow-lg shadow-purple-600/30">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white">{name}</h3>
      <p className="text-purple-400 font-medium mt-1">{role}</p>
      <p className="text-gray-400 mt-4 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
