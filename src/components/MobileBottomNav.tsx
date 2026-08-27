import React from 'react';
import { Home, Upload, Wrench, BookMarked, BookOpen } from 'lucide-react';

interface MobileBottomNavProps {
  currentView: string;
  onSelectView: (view: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  onSelectView,
}) => {
  return (
    <nav className="mobile-bottom-bar" aria-label="Mobile Navigation">
      <button 
        className={`bottom-tab ${currentView === 'home' ? 'active' : ''}`}
        onClick={() => onSelectView('home')}
      >
        <Home size={19} />
        <span>Home</span>
      </button>

      <button 
        className={`bottom-tab ${currentView === 'upload' ? 'active' : ''}`}
        onClick={() => onSelectView('upload')}
      >
        <Upload size={19} />
        <span>Upload</span>
      </button>

      <button 
        className={`bottom-tab ${currentView === 'tools' ? 'active' : ''}`}
        onClick={() => onSelectView('tools')}
      >
        <Wrench size={19} />
        <span>10 Tools</span>
      </button>

      <button 
        className={`bottom-tab ${currentView === 'dictionary' ? 'active' : ''}`}
        onClick={() => onSelectView('dictionary')}
      >
        <BookMarked size={19} />
        <span>Dictionary</span>
      </button>

      <button 
        className={`bottom-tab ${currentView === 'guides' ? 'active' : ''}`}
        onClick={() => onSelectView('guides')}
      >
        <BookOpen size={19} />
        <span>Guides</span>
      </button>
    </nav>
  );
};
