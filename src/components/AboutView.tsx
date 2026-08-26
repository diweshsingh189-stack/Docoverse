import React from 'react';
import { Sparkles, Heart, ShieldCheck, Globe, Users, BookOpen, Stethoscope } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface AboutViewProps {
  currentLanguage: Language;
  onOpenUpload: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ currentLanguage, onOpenUpload }) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-primary)', marginBottom: '12px' }}>
          <Heart size={15} color="#ef4444" />
          <span>Our Purpose & Ethics</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px' }}>
          About ReportSetu
        </h1>
        <p style={{ fontSize: '1.15rem', color: 'var(--brand-primary)', fontWeight: 600, maxWidth: '700px', margin: '0 auto' }}>
          Every Report. Clearly Explained.
        </p>
      </div>

      {/* Main Story Card */}
      <div className="card" style={{ padding: '36px', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '14px' }}>
          Democratizing Document Understanding for Everyone
        </h2>
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '18px' }}>
          Millions of individuals receive medical diagnostic reports, insurance settlement notices, discharge summaries, and legal documents every day. More often than not, these documents are filled with dense Latin terms, confusing reference intervals, and technical jargon that create immense anxiety for patients and their families.
        </p>
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>
          <strong>ReportSetu (Check.Doc..)</strong> was built to solve this exact problem: to act as an accessible bridge (Setu) between complex technical documents and simple human understanding in 11 Indian and regional languages.
        </p>

        {/* Pillars Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', borderTop: '1px solid var(--border-subtle)', paddingTop: '24px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Globe size={20} color="var(--brand-primary)" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>11 Indian Languages</h3>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Hindi, Bengali, Marathi, Tamil, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Urdu, and English.
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <ShieldCheck size={20} color="var(--status-normal)" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>Zero Data Retention</h3>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Your documents are processed securely in temporary session memory and can be permanently deleted with a single click.
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Stethoscope size={20} color="#ec4899" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>Educational & Safe</h3>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              We never diagnose diseases or prescribe medication. We empower you to have meaningful, informed conversations with your doctor.
            </p>
          </div>
        </div>
      </div>

      {/* Medical Safety Charter */}
      <div className="card" style={{ padding: '32px', borderLeft: '4px solid #10b981', marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
          Our Medical Safety & Ethics Charter
        </h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '14px' }}>
          ReportSetu is strictly an educational tool. We adhere to these core principles:
        </p>
        <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <li>We <strong>never diagnose diseases</strong> or provide definitive clinical prognostications.</li>
          <li>We <strong>never prescribe or alter dosages</strong> of any medications.</li>
          <li>We always emphasize discussing clinical findings with a qualified physician.</li>
          <li>We present verified reference intervals and highlight deviations neutrally without panic.</li>
        </ul>
      </div>

      {/* CTA Box */}
      <div style={{ textAlign: 'center', padding: '32px', borderRadius: 'var(--radius-xl)', backgroundColor: 'var(--bg-subtle)' }}>
        <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Ready to understand your report?
        </h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
          Private, fast, and completely free to use.
        </p>
        <button className="btn-primary" onClick={onOpenUpload} style={{ padding: '12px 28px', fontSize: '1rem' }}>
          Upload a Report Now
        </button>
      </div>
    </div>
  );
};
