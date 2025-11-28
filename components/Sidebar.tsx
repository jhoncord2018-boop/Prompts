import React from 'react';
import { SaveIcon, BuildIcon, BookIcon } from './Icon';

interface SidebarProps {
  onAction: (action: string) => void;
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ onAction, className = '' }) => {
  const tools = [
    { label: 'Save State', sub: 'Checkpoint', icon: <SaveIcon />, action: 'Make a checkpoint' },
    { label: 'Build', sub: 'Installer', icon: <BuildIcon />, action: 'Build the project installer' },
    { label: 'Textbook', sub: 'Docs', icon: <BookIcon />, action: 'Generate documentation' },
  ];

  return (
    <div className={`w-full md:w-64 bg-cyber-900 border-l border-gray-800 flex flex-col p-4 ${className}`}>
      <div className="mb-8 hidden md:block">
        <h2 className="text-xl font-bold font-mono text-white mb-1">CONTROLS</h2>
        <div className="h-1 w-12 bg-cyber-neon rounded"></div>
      </div>

      <div className="space-y-4">
        {tools.map((tool) => (
          <button
            key={tool.label}
            onClick={() => onAction(tool.action)}
            className="w-full flex items-center p-3 bg-cyber-800 hover:bg-gray-800 border border-gray-700 hover:border-cyber-neon transition-all duration-200 rounded group"
          >
            <div className="text-gray-400 group-hover:text-cyber-neon mr-3">
              {tool.icon}
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-gray-200 group-hover:text-white font-mono">{tool.label}</div>
              <div className="text-xs text-gray-500 group-hover:text-gray-400 font-sans">{tool.sub}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-auto pt-8 border-t border-gray-800 hidden md:block">
        <div className="text-xs text-gray-600 font-mono">
          STATUS: <span className="text-cyber-neon">ONLINE</span><br/>
          VER: 2.5.0<br/>
          MODE: STRICT
        </div>
      </div>
    </div>
  );
};

export default Sidebar;