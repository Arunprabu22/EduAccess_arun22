import React, { useState } from 'react';
import { Database, Layout, Lock, Cpu, Cloud, Code } from 'lucide-react';

interface NodeProps {
  icon: React.ElementType;
  label: string;
  color: string;
  onClick: () => void;
  active: boolean;
}

const Node: React.FC<NodeProps> = ({ icon: Icon, label, color, onClick, active }) => {
  return (
    <button
      onClick={onClick}
      className={`relative group flex flex-col items-center justify-center p-8 rounded-full border-2 transition-all duration-500 ${
        active 
          ? `bg-${color}-500/20 border-${color}-400 scale-110 shadow-[0_0_50px_rgba(0,0,0,0.5)]`
          : `bg-slate-800/50 border-slate-700 hover:border-${color}-500/50 hover:scale-105`
      }`}
      style={{
        boxShadow: active ? `0 0 30px ${color}` : 'none'
      }}
    >
      <Icon className={`w-10 h-10 mb-2 transition-colors duration-300 ${active ? 'text-white' : `text-${color}-400`}`} />
      <span className={`text-sm font-bold tracking-wider ${active ? 'text-white' : 'text-slate-400'}`}>
        {label}
      </span>
      
      {/* Orbital Rings */}
      {active && (
        <>
          <div className="absolute inset-0 rounded-full border border-white/20 animate-ping" />
          <div className="absolute -inset-4 rounded-full border border-dashed border-white/10 animate-spin-slow" />
        </>
      )}
    </button>
  );
};

const EduVerse: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const nodes = [
    { id: 'web', label: 'Full Stack', icon: Layout, color: 'indigo', x: 20, y: 30 },
    { id: 'data', label: 'Data Science', icon: Database, color: 'emerald', x: 70, y: 20 },
    { id: 'sec', label: 'Cyber Security', icon: Lock, color: 'red', x: 50, y: 60 },
    { id: 'ai', label: 'AI & ML', icon: Cpu, color: 'purple', x: 20, y: 80 },
    { id: 'cloud', label: 'Cloud Comp', icon: Cloud, color: 'sky', x: 80, y: 70 },
    { id: 'algo', label: 'Algorithms', icon: Code, color: 'amber', x: 50, y: 10 },
  ];

  return (
    <div className="min-h-screen bg-slate-900 overflow-hidden relative pt-20">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10 h-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-white">Explore the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">EduVerse</span></h1>
          <p className="text-slate-400">Interactive Knowledge Map. Select a node to begin your journey.</p>
        </div>

        <div className="relative h-[600px] w-full glass-card rounded-3xl overflow-hidden">
          {/* Connection Lines (SVGs) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
             <line x1="20%" y1="30%" x2="50%" y2="10%" stroke="#334155" strokeWidth="2" />
             <line x1="50%" y1="10%" x2="70%" y2="20%" stroke="#334155" strokeWidth="2" />
             <line x1="20%" y1="30%" x2="50%" y2="60%" stroke="#334155" strokeWidth="2" />
             <line x1="50%" y1="60%" x2="80%" y2="70%" stroke="#334155" strokeWidth="2" />
             <line x1="20%" y1="30%" x2="20%" y2="80%" stroke="#334155" strokeWidth="2" />
          </svg>

          {nodes.map((node) => (
             <div
               key={node.id}
               className="absolute transform -translate-x-1/2 -translate-y-1/2"
               style={{ left: `${node.x}%`, top: `${node.y}%` }}
             >
               <Node 
                 {...node} 
                 active={activeNode === node.id}
                 onClick={() => setActiveNode(node.id)}
               />
             </div>
          ))}
          
          {/* Info Panel */}
          {activeNode && (
            <div className="absolute bottom-8 right-8 w-80 glass p-6 rounded-xl animate-fade-in-up">
              <h3 className="text-xl font-bold text-white mb-2">
                {nodes.find(n => n.id === activeNode)?.label}
              </h3>
              <p className="text-slate-300 text-sm mb-4">
                Master the fundamentals and advanced concepts of {nodes.find(n => n.id === activeNode)?.label}. 
                12 Modules • 45 Projects
              </p>
              <button className="w-full btn-primary py-2 text-sm">
                Start Learning Track
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EduVerse;
