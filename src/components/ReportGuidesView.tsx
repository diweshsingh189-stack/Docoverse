import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Stethoscope, 
  ArrowRight, 
  Sparkles, 
  FileText,
  Upload
} from 'lucide-react';
import { REPORT_GUIDES } from '../data/guides';
import { Language, ReportGuide } from '../types';

interface ReportGuidesViewProps {
  currentLanguage: Language;
  onOpenUpload: () => void;
  onSelectSample: (sampleKey: string) => void;
  onSelectDictionaryTerm?: (termId: string) => void;
}

export const ReportGuidesView: React.FC<ReportGuidesViewProps> = ({
  currentLanguage,
  onOpenUpload,
  onSelectSample,
  onSelectDictionaryTerm,
}) => {
  const [activeGuide, setActiveGuide] = useState<ReportGuide>(REPORT_GUIDES[0]);

  return (
    <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
      {/* Guides Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-primary)', marginBottom: '12px' }}>
          <BookOpen size={16} />
          <span>Educational Report Guides</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
          How to Read Your Medical Reports
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto' }}>
          Practical, physician-aligned guides explaining what your tests measure, how to spot normal ranges, and what questions to ask.
        </p>
      </div>

      {/* Guide Navigation Selector Bar */}
      <div 
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '12px',
          marginBottom: '28px',
        }}
      >
        {REPORT_GUIDES.map((guide) => (
          <button
            key={guide.id}
            onClick={() => setActiveGuide(guide)}
            style={{
              padding: '10px 18px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: activeGuide.id === guide.id ? 'var(--brand-primary)' : 'var(--bg-surface)',
              color: activeGuide.id === guide.id ? '#ffffff' : 'var(--text-primary)',
              border: '1px solid',
              borderColor: activeGuide.id === guide.id ? 'var(--brand-primary)' : 'var(--border-medium)',
              fontWeight: 700,
              fontSize: '0.9rem',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
              boxShadow: activeGuide.id === guide.id ? '0 4px 12px var(--brand-glow)' : 'var(--shadow-sm)',
            }}
          >
            <FileText size={16} />
            <span>{guide.title.replace('How to Read a ', '').replace(' Report', '')}</span>
          </button>
        ))}
      </div>

      {/* Main Guide Detail Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '28px', alignItems: 'start' }}>
        {/* Left: Guide Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Guide Header Card */}
          <div className="card" style={{ padding: '32px', borderLeft: '4px solid var(--brand-primary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span className="status-badge normal" style={{ textTransform: 'uppercase' }}>
                {activeGuide.category}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={14} /> {activeGuide.readTime}
              </span>
            </div>

            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              {activeGuide.title}
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--brand-primary)', fontWeight: 600, marginBottom: '16px' }}>
              {activeGuide.subtitle}
            </p>
            <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {activeGuide.summary}
            </p>
          </div>

          {/* Key Tests In This Report */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '14px' }}>
              Key Parameters Included in This Report:
            </h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {activeGuide.keyTests.map((t, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          <div className="card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '20px' }}>
              Step-by-Step Interpretation:
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {activeGuide.steps.map((step, idx) => (
                <div 
                  key={idx}
                  style={{
                    padding: '20px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
                    {step.title}
                  </h4>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Common Mistakes to Avoid */}
          <div className="card" style={{ borderLeft: '4px solid #f59e0b' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={20} color="#f59e0b" />
              <span>Common Interpretation Mistakes to Avoid:</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {activeGuide.commonMistakes.map((mistake, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  <span style={{ color: '#f59e0b', fontWeight: 700 }}>✕</span>
                  <span>{mistake}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Questions to Ask Doctor */}
          <div className="card" style={{ borderLeft: '4px solid #10b981' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Stethoscope size={20} color="#10b981" />
              <span>Smart Questions to Ask Your Doctor:</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {activeGuide.doctorDiscussionTips.map((q, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                  <CheckCircle2 size={16} color="#10b981" />
                  <span>{q}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Quick Actions & Internal Linking */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'sticky', top: '90px' }}>
          {/* Upload Callout Card */}
          <div 
            className="card" 
            style={{ 
              background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-subtle) 100%)',
              border: '2px solid var(--brand-primary)',
              textAlign: 'center',
              padding: '24px',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'var(--brand-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
                color: '#ffffff',
              }}
            >
              <Upload size={22} />
            </div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Have This Report?
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Upload your {activeGuide.title.replace('How to Read a ', '').replace(' Report', '')} and get personalized findings instantly.
            </p>
            <button className="btn-primary" onClick={onOpenUpload} style={{ width: '100%', padding: '10px' }}>
              Upload & Simplify Now
            </button>
          </div>

          {/* Test Verified Sample Card */}
          <div className="card" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
              Try a Verified Sample:
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                className="btn-secondary"
                onClick={() => onSelectSample('cbc')}
                style={{ width: '100%', justifyContent: 'space-between', fontSize: '0.85rem', padding: '8px 12px' }}
              >
                <span>Sample CBC Hemogram</span>
                <ArrowRight size={14} />
              </button>
              <button
                className="btn-secondary"
                onClick={() => onSelectSample('lft')}
                style={{ width: '100%', justifyContent: 'space-between', fontSize: '0.85rem', padding: '8px 12px' }}
              >
                <span>Sample LFT Liver Panel</span>
                <ArrowRight size={14} />
              </button>
              <button
                className="btn-secondary"
                onClick={() => onSelectSample('lipid')}
                style={{ width: '100%', justifyContent: 'space-between', fontSize: '0.85rem', padding: '8px 12px' }}
              >
                <span>Sample Lipid Profile</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
