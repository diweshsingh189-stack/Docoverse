import React from 'react';
import { UploadCloud, Globe, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface HowItWorksProps {
  currentLanguage: Language;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ currentLanguage }) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const steps = [
    {
      num: '01',
      title: t.step1Title,
      desc: t.step1Desc,
      icon: <UploadCloud size={28} color="#0ea5e9" />,
      color: '#0ea5e9',
      features: ['PDF, JPG, PNG', 'Auto-detect Medical Report Type', 'Private in-memory upload']
    },
    {
      num: '02',
      title: t.step2Title,
      desc: t.step2Desc,
      icon: <Globe size={28} color="#10b981" />,
      color: '#10b981',
      features: ['11 Indian languages', 'Simplified everyday terminology', 'Audio speech synthesis']
    },
    {
      num: '03',
      title: t.step3Title,
      desc: t.step3Desc,
      icon: <Lightbulb size={28} color="#f59e0b" />,
      color: '#f59e0b',
      features: ['Normal vs Attention metrics', 'Original vs Simplified split view', 'Questions for your doctor']
    },
  ];

  return (
    <section style={{ padding: '60px 0 40px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
          {t.howItWorksHeading}
        </h2>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
          {t.howItWorksSubtitle}
        </p>
      </div>

      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}
      >
        {steps.map((step, idx) => (
          <div 
            key={idx}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Subtle top indicator bar */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: step.color }} />

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div 
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--bg-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {step.icon}
                </div>
                <span 
                  style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: 800, 
                    color: 'var(--text-muted)', 
                    opacity: 0.5,
                    fontFamily: 'monospace'
                  }}
                >
                  {step.num}
                </span>
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
                {step.title}
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.6 }}>
                {step.desc}
              </p>
            </div>

            {/* Bullet features */}
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {step.features.map((feat, fIdx) => (
                <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  <CheckCircle2 size={15} color={step.color} />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
