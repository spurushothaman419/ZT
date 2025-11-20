import React, { useState } from 'react';
import { TABLE_OF_CONTENTS } from '../constants';
import { Chapter, Lab } from '../types';
import { ChevronDown, ChevronRight, BookOpen, Terminal, ShieldCheck } from 'lucide-react';

interface SidebarProps {
  activeId: string | null;
  onSelect: (item: Chapter | Lab) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeId, onSelect, isOpen, onCloseMobile }) => {
  // Track open/closed state of sections. Default Part 1 to open.
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ 'part-1': true });

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-40 w-80 bg-cyber-900 border-r border-cyber-700 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 flex flex-col
      `}
    >
      <div className="p-4 border-b border-cyber-700 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-cyber-accent font-bold tracking-wider">
          <ShieldCheck className="w-6 h-6" />
          <span>ZT ARCHITECT</span>
        </div>
        <button onClick={onCloseMobile} className="md:hidden text-cyber-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        {TABLE_OF_CONTENTS.map((section) => (
          <div key={section.id} className="mb-2">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-cyber-400 uppercase hover:bg-cyber-800 rounded transition-colors"
            >
              <span className="truncate text-left flex-1 mr-2">{section.title}</span>
              {openSections[section.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            
            {openSections[section.id] && (
              <div className="mt-1 space-y-0.5 pl-2">
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelect(item);
                      if (window.innerWidth < 768) onCloseMobile();
                    }}
                    className={`
                      w-full flex items-center px-3 py-2 text-sm rounded transition-colors border-l-2
                      ${activeId === item.id 
                        ? 'bg-cyber-800 text-cyber-accent border-cyber-accent' 
                        : 'text-cyber-300 border-transparent hover:bg-cyber-800 hover:text-white'
                      }
                    `}
                  >
                    {item.type === 'lab' ? (
                      <Terminal size={14} className="mr-2 shrink-0 text-cyber-danger" />
                    ) : (
                      <BookOpen size={14} className="mr-2 shrink-0 text-cyber-500" />
                    )}
                    <span className="truncate text-left">{item.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      
      <div className="p-4 border-t border-cyber-700 text-xs text-cyber-500 text-center">
        v1.0.0 • SLED IT Inc. 2025
      </div>
    </aside>
  );
};
