import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ContentArea } from './components/ContentArea';
import { AssessmentTool } from './components/AssessmentTool';
import { ChatWidget } from './components/ChatWidget';
import { TABLE_OF_CONTENTS } from './constants';
import { Chapter, Lab, ViewMode } from './types';
import { Menu, BarChart2, Book } from 'lucide-react';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<Chapter | Lab>(TABLE_OF_CONTENTS[0].items[0]);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.READING);

  const handleSelectItem = (item: Chapter | Lab) => {
    setActiveItem(item);
    setViewMode(item.type === 'lab' ? ViewMode.LAB : ViewMode.READING);
  };

  const toggleAssessment = () => {
    if (viewMode === ViewMode.ASSESSMENT) {
        setViewMode(activeItem.type === 'lab' ? ViewMode.LAB : ViewMode.READING);
    } else {
        setViewMode(ViewMode.ASSESSMENT);
    }
    setSidebarOpen(false); // Close mobile sidebar if open
  };

  return (
    <div className="flex h-screen bg-[#0a0a0f] text-cyber-50 overflow-hidden font-sans selection:bg-cyber-accent selection:text-cyber-900">
      <Sidebar 
        activeId={activeItem.id} 
        onSelect={handleSelectItem} 
        isOpen={sidebarOpen} 
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="md:hidden h-14 bg-cyber-900 border-b border-cyber-700 flex items-center justify-between px-4 shrink-0">
          <button onClick={() => setSidebarOpen(true)} className="text-cyber-300 hover:text-white">
            <Menu size={24} />
          </button>
          <span className="font-bold text-cyber-accent">ZT ARCHITECT</span>
          <div className="w-6" /> {/* Spacer */}
        </header>

        {/* Top Toolbar (Desktop + Mobile) */}
        <div className="h-16 border-b border-cyber-700 bg-cyber-900/50 backdrop-blur flex items-center justify-between px-6 shrink-0">
          <div className="hidden md:block text-sm text-cyber-400">
            Current Section: <span className="text-cyber-100 font-medium">{activeItem.title}</span>
          </div>
          
          <div className="flex items-center space-x-4">
             <button 
               onClick={() => setViewMode(ViewMode.READING)}
               className={`flex items-center space-x-2 px-3 py-1.5 rounded text-sm transition-colors
                 ${viewMode !== ViewMode.ASSESSMENT ? 'bg-cyber-700 text-white' : 'text-cyber-400 hover:text-white'}
               `}
             >
               <Book size={16} />
               <span className="hidden sm:inline">Content</span>
             </button>
             
             <button 
               onClick={toggleAssessment}
               className={`flex items-center space-x-2 px-3 py-1.5 rounded text-sm transition-colors
                 ${viewMode === ViewMode.ASSESSMENT ? 'bg-cyber-accent text-cyber-900' : 'text-cyber-400 hover:text-white hover:bg-cyber-800'}
               `}
             >
               <BarChart2 size={16} />
               <span className="hidden sm:inline">Maturity Tool</span>
             </button>
          </div>
        </div>

        {/* Main Scrollable Area */}
        <div className="flex-1 overflow-y-auto scroll-smooth relative">
          {viewMode === ViewMode.ASSESSMENT ? (
             <div className="max-w-5xl mx-auto p-6 md:p-12">
                <header className="mb-8">
                   <h1 className="text-3xl font-bold text-white mb-2">Assessment Center</h1>
                   <p className="text-cyber-300">Evaluate your Zero Trust implementation progress.</p>
                </header>
                <AssessmentTool />
             </div>
          ) : (
             <ContentArea activeItem={activeItem} />
          )}
        </div>
      </div>

      <ChatWidget />
    </div>
  );
};

export default App;
