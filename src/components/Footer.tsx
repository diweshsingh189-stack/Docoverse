import React from 'react';
import { FileText, ShieldCheck, Heart, Globe, Stethoscope } from 'lucide-react';
import { Language } from '../types';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  currentLanguage: Language;
  onNavigate: (view: string) => void;
  onSelectLanguage: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentLanguage,
  onNavigate,
  onSelectLanguage,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <footer 
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '50px 20px 30px',
        marginTop: 'auto',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Top Footer Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '36px',
            marginBottom: '40px',
          }}
        >
          {/* Column 1: Brand & Tagline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div className="brand-icon-wrap" style={{ width: '32px', height: '32px' }}>
                <FileText size={18} />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Doco<span style={{ color: 'var(--brand-primary)' }}>Verse</span>
              </span>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 600 }}>
              {t.tagline}
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '16px' }}>
              Transforming complex medical diagnostic tests, blood panels, and clinical pathology reports into simple, everyday language across 11 Indian languages.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--status-normal)', fontWeight: 600 }}>
              <ShieldCheck size={16} />
              <span>Zero Permanent Health Data Retention</span>
            </div>
          </div>

          {/* Column 2: Navigation & Sections */}
          <div>
            <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '14px' }}>
              Platform Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <button onClick={() => onNavigate('home')} style={{ textAlign: 'left', color: 'inherit' }}>🏠 {t.navHome}</button>
              <button onClick={() => onNavigate('upload')} style={{ textAlign: 'left', color: 'inherit' }}>📤 {t.navUpload}</button>
              <button onClick={() => onNavigate('tools')} style={{ textAlign: 'left', color: 'inherit' }}>🛠 {t.navFreeTools} (10 Tools)</button>
              <button onClick={() => onNavigate('ranges')} style={{ textAlign: 'left', color: 'inherit' }}>🩺 {t.navNormalRanges || 'Normal Range Chart'} (35+ Tests)</button>
              <button onClick={() => onNavigate('dictionary')} style={{ textAlign: 'left', color: 'inherit' }}>📖 {t.navDictionary}</button>
              <button onClick={() => onNavigate('guides')} style={{ textAlign: 'left', color: 'inherit' }}>📚 {t.navGuides}</button>
              <button onClick={() => onNavigate('hospitals')} style={{ textAlign: 'left', color: 'inherit' }}>🏥 {t.navHospitals || 'Top Hospitals'}</button>
              <button onClick={() => onNavigate('organizations')} style={{ textAlign: 'left', color: 'inherit' }}>🏢 {t.navForOrg}</button>
              <button onClick={() => onNavigate('about')} style={{ textAlign: 'left', color: 'inherit' }}>ℹ️ {t.navAbout}</button>
              <button onClick={() => onNavigate('privacy')} style={{ textAlign: 'left', color: 'inherit' }}>🔒 {t.navPrivacy}</button>
            </div>
          </div>

          {/* Column 3: Report Guides SEO */}
          <div>
            <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '14px' }}>
              Popular Report Guides
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <button onClick={() => onNavigate('guides')} style={{ textAlign: 'left', color: 'inherit' }}>How to Read a CBC Report</button>
              <button onClick={() => onNavigate('guides')} style={{ textAlign: 'left', color: 'inherit' }}>How to Read an LFT Report</button>
              <button onClick={() => onNavigate('guides')} style={{ textAlign: 'left', color: 'inherit' }}>How to Read a KFT Report</button>
              <button onClick={() => onNavigate('guides')} style={{ textAlign: 'left', color: 'inherit' }}>How to Read a Thyroid Report</button>
              <button onClick={() => onNavigate('guides')} style={{ textAlign: 'left', color: 'inherit' }}>How to Read a Lipid Profile</button>
              <button onClick={() => onNavigate('guides')} style={{ textAlign: 'left', color: 'inherit' }}>Understanding HbA1c Diabetes</button>
            </div>
          </div>

          {/* Column 4: 11 Supported Languages */}
          <div>
            <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Globe size={16} color="var(--brand-primary)" />
              <span>11 Languages</span>
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onSelectLanguage(lang.code)}
                  style={{
                    fontSize: '0.8rem',
                    padding: '4px 8px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: currentLanguage === lang.code ? 'var(--brand-primary)' : 'var(--bg-subtle)',
                    color: currentLanguage === lang.code ? '#ffffff' : 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Medical Safety Disclaimer Alert */}
        <div 
          style={{
            padding: '16px 20px',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '28px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <Stethoscope size={20} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
          <div>
            <strong>Medical Disclaimer:</strong> DocoVerse provides educational explanations only. It does not replace professional medical diagnosis, advice, or treatment by a qualified registered doctor. Always consult your healthcare provider regarding laboratory test results.
          </div>
        </div>

        {/* Bottom copyright line */}
        <div 
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            © {new Date().getFullYear()} DocoVerse. Built for clarity, designed for everyone.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button onClick={() => onNavigate('privacy')} style={{ color: 'inherit' }}>Privacy Policy</button>
            <button onClick={() => onNavigate('about')} style={{ color: 'inherit' }}>About Us</button>
            <button onClick={() => onNavigate('organizations')} style={{ color: 'inherit' }}>For Hospitals & NGOs</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
