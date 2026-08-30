import { Home, Upload, Wrench, Activity, BookMarked, BookOpen } from 'lucide-react';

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
        <Home size={18} />
        <span>Home</span>
      </button>

      <button 
        className={`bottom-tab ${currentView === 'upload' ? 'active' : ''}`}
        onClick={() => onSelectView('upload')}
      >
        <Upload size={18} />
        <span>Upload</span>
      </button>

      <button 
        className={`bottom-tab ${currentView === 'tools' ? 'active' : ''}`}
        onClick={() => onSelectView('tools')}
      >
        <Wrench size={18} />
        <span>Tools</span>
      </button>

      <button 
        className={`bottom-tab ${currentView === 'ranges' ? 'active' : ''}`}
        onClick={() => onSelectView('ranges')}
      >
        <Activity size={18} />
        <span>Ranges</span>
      </button>

      <button 
        className={`bottom-tab ${currentView === 'dictionary' ? 'active' : ''}`}
        onClick={() => onSelectView('dictionary')}
      >
        <BookMarked size={18} />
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
