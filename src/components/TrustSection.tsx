import React from 'react';
import { ShieldCheck, Globe2, BookCheck, Cpu, Stethoscope } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface TrustSectionProps {
  currentLanguage: Language;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ currentLanguage }) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const trustItems = [
    {
      icon: <ShieldCheck size={26} color="#10b981" />,
      title: t.trustCards.privacy.title,
      desc: t.trustCards.privacy.desc,
      badge: 'Zero Storage'
    },
    {
      icon: <Globe2 size={26} color="#0ea5e9" />,
      title: t.trustCards.multilingual.title,
      desc: t.trustCards.multilingual.desc,
      badge: '11 Languages'
    },
    {
      icon: <BookCheck size={26} color="#f59e0b" />,
      title: t.trustCards.simple.title,
      desc: t.trustCards.simple.desc,
      badge: 'Jargon-Free'
    },
    {
      icon: <Cpu size={26} color="#8b5cf6" />,
      title: t.trustCards.aiAssisted.title,
      desc: t.trustCards.aiAssisted.desc,
      badge: 'OCR Verified'
    },
    {
      icon: <Stethoscope size={26} color="#ec4899" />,
      title: t.trustCards.disclaimer.title,
      desc: t.trustCards.disclaimer.desc,
      badge: 'Safe & Ethical'
    },
  ];

  return (
    <section style={{ padding: '50px 0 30px' }}>
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <h2 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
          {t.trustHeading}
        </h2>
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
          Transparent, privacy-respecting technology designed to empower patients, families, and citizens.
        </p>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
        }}
      >
        {trustItems.map((item, idx) => (
          <div 
            key={idx} 
            className="card"
            style={{
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <div 
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {item.icon}
                </div>
                <span 
                  style={{ 
                    fontSize: '0.72rem', 
                    fontWeight: 700, 
                    padding: '2px 8px', 
                    borderRadius: 'var(--radius-full)', 
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-muted)'
                  }}
                >
                  {item.badge}
                </span>
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
