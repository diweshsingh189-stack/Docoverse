import React from 'react';
import { Upload, BookOpen, ShieldCheck, Sparkles, FileCheck, ArrowRight, Activity } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HeroProps {
  currentLanguage: Language;
  onOpenUpload: () => void;
  onSelectSample: (sampleKey: string) => void;
  onExploreGuides: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  currentLanguage,
  onOpenUpload,
  onSelectSample,
  onExploreGuides,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <section style={{ textAlign: 'center', padding: '48px 0 36px', position: 'relative' }}>
      {/* Privacy guarantee badge */}
      <div 
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border-medium)',
          fontSize: '0.86rem',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          marginBottom: '24px',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <ShieldCheck size={17} color="var(--status-normal)" />
        <span>{t.privacyGuarantee}</span>
      </div>

      {/* Main Hero Heading */}
      <h1 
        style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: '-0.03em',
          color: 'var(--text-primary)',
          maxWidth: '900px',
          margin: '0 auto 18px',
        }}
      >
        {t.heroHeading.split('.').map((part, index) => 
          part.trim() ? (
            <span key={index} style={{ display: index > 0 ? 'inline' : 'inline' }}>
              {index === 1 ? (
                <span style={{ 
                  background: 'var(--brand-gradient)', 
                  WebkitBackgroundClip: 'text', 
                  WebkitTextFillColor: 'transparent' 
                }}>
                  {' ' + part}.
                </span>
              ) : (
                part + (index === 0 && t.heroHeading.includes('.') ? '.' : '')
              )}
            </span>
          ) : null
        )}
      </h1>

      {/* Subtitle */}
      <p 
        style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: 'var(--text-secondary)',
          maxWidth: '720px',
          margin: '0 auto 32px',
          lineHeight: 1.55,
        }}
      >
        {t.heroSubtitle}
      </p>

      {/* Hero CTA Buttons */}
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '14px',
          flexWrap: 'wrap',
          marginBottom: '36px',
        }}
      >
        <button 
          className="btn-primary" 
          onClick={onOpenUpload}
          style={{ padding: '14px 28px', fontSize: '1.05rem' }}
        >
          <Upload size={20} />
          <span>{t.btnUploadReport}</span>
        </button>

        <button 
          className="btn-secondary" 
          onClick={onExploreGuides}
          style={{ padding: '14px 24px', fontSize: '1.05rem' }}
        >
          <BookOpen size={20} color="var(--brand-primary)" />
          <span>{t.btnExploreGuides}</span>
        </button>
      </div>

      {/* Instant Sample Reports Selector Bar */}
      <div 
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '14px 20px',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Sparkles size={14} color="var(--brand-primary)" />
          <span>No document right now? Test with one-click real samples:</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => onSelectSample('cbc')}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <Activity size={14} color="#0ea5e9" />
            <span>CBC Blood Report</span>
          </button>

          <button
            onClick={() => onSelectSample('lft')}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <Activity size={14} color="#10b981" />
            <span>Liver (LFT) Report</span>
          </button>

          <button
            onClick={() => onSelectSample('lipid')}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <Activity size={14} color="#f59e0b" />
            <span>Lipid (Cholesterol)</span>
          </button>

          <button
            onClick={() => onSelectSample('insurance')}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <FileCheck size={14} color="#6366f1" />
            <span>Insurance Claim Bill</span>
          </button>
        </div>
      </div>
    </section>
  );
};
