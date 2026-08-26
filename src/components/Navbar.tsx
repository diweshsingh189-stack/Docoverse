import React, { useState } from 'react';
import { 
  FileText, 
  Languages, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  Upload, 
  BookOpen, 
  BookMarked, 
  Wrench, 
  ShieldCheck, 
  Building2,
  Check
} from 'lucide-react';
import { Language, LanguageOption } from '../types';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  currentLanguage: Language;
  setCurrentLanguage: (lang: Language) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  onOpenUpload: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  currentLanguage,
  setCurrentLanguage,
  theme,
  setTheme,
  onOpenUpload,
}) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0];

  const handleNavClick = (view: string) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLangSelect = (lang: LanguageOption) => {
    setCurrentLanguage(lang.code);
    setLangMenuOpen(false);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Brand Logo */}
        <button 
          className="brand-logo" 
          onClick={() => handleNavClick('home')}
          aria-label="ReportSetu Home"
        >
          <div className="brand-icon-wrap">
            <FileText size={22} strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>Report<span style={{ color: 'var(--brand-primary)' }}>Setu</span></span>
              <span style={{ fontSize: '0.65rem', background: 'var(--brand-glow)', color: 'var(--brand-primary)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--brand-primary)' }}>
                Check.Doc..
              </span>
            </div>
            <span className="brand-tagline-badge">{t.tagline}</span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="nav-links" aria-label="Main Navigation">
          <button 
            className={`nav-link-btn ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            {t.navHome}
          </button>
          <button 
            className={`nav-link-btn ${currentView === 'upload' ? 'active' : ''}`}
            onClick={() => handleNavClick('upload')}
          >
            {t.navUpload}
          </button>
          <button 
            className={`nav-link-btn ${currentView === 'tools' ? 'active' : ''}`}
            onClick={() => handleNavClick('tools')}
          >
            {t.navFreeTools}
          </button>
          <button 
            className={`nav-link-btn ${currentView === 'dictionary' ? 'active' : ''}`}
            onClick={() => handleNavClick('dictionary')}
          >
            {t.navDictionary}
          </button>
          <button 
            className={`nav-link-btn ${currentView === 'guides' ? 'active' : ''}`}
            onClick={() => handleNavClick('guides')}
          >
            {t.navGuides}
          </button>
          <button 
            className={`nav-link-btn ${currentView === 'organizations' ? 'active' : ''}`}
            onClick={() => handleNavClick('organizations')}
          >
            {t.navForOrg}
          </button>
          <button 
            className={`nav-link-btn ${currentView === 'about' ? 'active' : ''}`}
            onClick={() => handleNavClick('about')}
          >
            {t.navAbout}
          </button>
        </nav>

        {/* Right Actions: Language, Theme, Upload CTA */}
        <div className="nav-actions">
          {/* Language Selector Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              className="lang-select-btn" 
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              title="Select Language"
              aria-expanded={langMenuOpen}
            >
              <Languages size={17} />
              <span>{currentLangObj.nativeName}</span>
            </button>

            {langMenuOpen && (
              <div 
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '110%',
                  width: '240px',
                  backgroundColor: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-xl)',
                  padding: '8px',
                  zIndex: 100,
                  maxHeight: '340px',
                  overflowY: 'auto',
                }}
              >
                <div style={{ padding: '6px 10px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Select Language (11 Languages)
                </div>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLangSelect(lang)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.9rem',
                      color: currentLanguage === lang.code ? 'var(--brand-primary)' : 'var(--text-primary)',
                      backgroundColor: currentLanguage === lang.code ? 'var(--bg-subtle)' : 'transparent',
                      fontWeight: currentLanguage === lang.code ? 600 : 400,
                      textAlign: 'left',
                      transition: 'background-color 0.15s ease',
                    }}
                  >
                    <span>
                      {lang.nativeName} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>({lang.name})</span>
                    </span>
                    {currentLanguage === lang.code && <Check size={16} color="var(--brand-primary)" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={17} color="#fbbf24" /> : <Moon size={17} />}
          </button>

          {/* Direct Upload CTA Button */}
          <button 
            className="btn-primary" 
            onClick={onOpenUpload}
            style={{ padding: '8px 16px', fontSize: '0.9rem' }}
          >
            <Upload size={16} />
            <span>{t.btnUploadReport}</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button 
            className="theme-toggle-btn"
            style={{ display: 'none' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-nav-toggle"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          style={{
            padding: '16px 20px 24px',
            borderTop: '1px solid var(--border-subtle)',
            backgroundColor: 'var(--bg-surface)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <button className="nav-link-btn" onClick={() => handleNavClick('home')}>🏠 {t.navHome}</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('upload')}>📤 {t.navUpload}</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('tools')}>🛠 {t.navFreeTools}</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('dictionary')}>📖 {t.navDictionary}</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('guides')}>📚 {t.navGuides}</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('organizations')}>🏥 {t.navForOrg}</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('about')}>ℹ️ {t.navAbout}</button>
          <button className="nav-link-btn" onClick={() => handleNavClick('privacy')}>🔒 {t.navPrivacy}</button>
        </div>
      )}
    </header>
  );
};
