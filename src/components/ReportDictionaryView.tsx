import React, { useState, useMemo } from 'react';
import { Search, BookOpen, Volume2, ArrowRight, X, AlertCircle, ShieldAlert, Sparkles, Stethoscope } from 'lucide-react';
import { DICTIONARY_TERMS } from '../data/dictionary';
import { DictionaryTerm, Language } from '../types';
import { ttsService } from '../services/ttsService';

interface ReportDictionaryViewProps {
  currentLanguage: Language;
  initialTermId?: string;
  onOpenUpload: () => void;
}

export const ReportDictionaryView: React.FC<ReportDictionaryViewProps> = ({
  currentLanguage,
  initialTermId,
  onOpenUpload,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalTerm, setActiveModalTerm] = useState<DictionaryTerm | null>(
    initialTermId ? DICTIONARY_TERMS.find((d) => d.id === initialTermId) || null : null
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  const categories = [
    { id: 'all', label: 'All Tests (16)' },
    { id: 'blood', label: '🩸 Blood & CBC' },
    { id: 'liver_kidney', label: '🧪 Liver & Kidney' },
    { id: 'heart_lipid', label: '🫀 Heart & Lipids' },
    { id: 'hormones', label: '🦋 Thyroid, Sugar & Vitamins' },
  ];

  const filteredTerms = useMemo(() => {
    return DICTIONARY_TERMS.filter((term) => {
      let matchCategory = true;
      if (selectedCategory === 'blood') {
        matchCategory = ['hemoglobin', 'platelets', 'wbc', 'rbc', 'esr'].includes(term.id);
      } else if (selectedCategory === 'liver_kidney') {
        matchCategory = ['creatinine', 'sgpt', 'sgot', 'bilirubin', 'uric_acid'].includes(term.id);
      } else if (selectedCategory === 'heart_lipid') {
        matchCategory = ['ldl', 'hdl', 'crp'].includes(term.id);
      } else if (selectedCategory === 'hormones') {
        matchCategory = ['tsh', 'hba1c', 'vitamin_d'].includes(term.id);
      }

      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        term.term.toLowerCase().includes(q) ||
        (term.fullName && term.fullName.toLowerCase().includes(q)) ||
        term.meaning.toLowerCase().includes(q) ||
        (term.relatedTerms && term.relatedTerms.some((t) => t.toLowerCase().includes(q)));
      return matchCategory && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  const handleSpeak = (text: string) => {
    if (isSpeaking) {
      ttsService.stop();
      setIsSpeaking(false);
    } else {
      ttsService.speak(text, currentLanguage);
      setIsSpeaking(true);
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-primary)', marginBottom: '12px' }}>
          <BookOpen size={16} />
          <span>Comprehensive Medical & Lab Reference Library</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
          Medical Report Dictionary & Lab Explainer
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto' }}>
          Demystifying complex medical abbreviations, laboratory test markers, reference ranges, and clinical numbers.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="card" style={{ padding: '20px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '260px', position: 'relative' }}>
            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by test, abbreviation (e.g. TSH, HbA1c, SGPT, Bilirubin, Vitamin D, Creatinine)..."
              style={{
                width: '100%',
                padding: '10px 14px 10px 42px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-medium)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
              }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <X size={16} />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  backgroundColor: selectedCategory === cat.id ? 'var(--brand-primary)' : 'var(--bg-subtle)',
                  color: selectedCategory === cat.id ? '#ffffff' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: selectedCategory === cat.id ? 'var(--brand-primary)' : 'var(--border-subtle)',
                  transition: 'all 0.15s ease',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Terms Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        {filteredTerms.map((term) => (
          <div
            key={term.id}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              cursor: 'pointer',
              transition: 'transform 0.15s ease, border-color 0.15s ease',
            }}
            onClick={() => setActiveModalTerm(term)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.borderColor = 'var(--brand-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span className="status-badge normal" style={{ fontSize: '0.75rem' }}>
                  {term.category.toUpperCase()}
                </span>
                {term.unit && (
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                    {term.unit}
                  </span>
                )}
              </div>

              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {term.term}
              </h3>
              {term.fullName && term.fullName !== term.term && (
                <div style={{ fontSize: '0.85rem', color: 'var(--brand-primary)', marginBottom: '8px', fontWeight: 500 }}>
                  {term.fullName}
                </div>
              )}

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {term.meaning}
              </p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {term.referenceRange ? 'Reference Range Included' : 'Official Document'}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--brand-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                Details <ArrowRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '48px 20px', marginBottom: '40px' }}>
          <AlertCircle size={36} color="var(--text-muted)" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
            No matching terms found
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '18px' }}>
            Try searching for a different parameter or upload your report for auto-analysis.
          </p>
          <button className="btn-primary" onClick={onOpenUpload}>
            Upload Report Directly
          </button>
        </div>
      )}

      {/* Term Detail Modal */}
      {activeModalTerm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1050,
            padding: '20px',
          }}
          onClick={() => setActiveModalTerm(null)}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '32px',
              boxShadow: 'var(--shadow-xl)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <span className="status-badge normal" style={{ marginBottom: '6px' }}>
                  {activeModalTerm.category.toUpperCase()}
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {activeModalTerm.term}
                </h2>
                {activeModalTerm.fullName && activeModalTerm.fullName !== activeModalTerm.term && (
                  <div style={{ fontSize: '0.92rem', color: 'var(--brand-primary)', fontWeight: 600 }}>
                    {activeModalTerm.fullName}
                  </div>
                )}
              </div>
              <button onClick={() => setActiveModalTerm(null)} style={{ padding: '6px', color: 'var(--text-muted)' }}>
                <X size={22} />
              </button>
            </div>

            {/* Listen Audio */}
            <div style={{ marginBottom: '20px' }}>
              <button
                className="btn-secondary"
                onClick={() => handleSpeak(`${activeModalTerm.term}. ${activeModalTerm.meaning} ${activeModalTerm.referenceRange ? 'Standard range: ' + activeModalTerm.referenceRange : ''}`)}
                style={{ fontSize: '0.85rem' }}
              >
                <Volume2 size={16} color="var(--brand-primary)" />
                <span>{isSpeaking ? 'Stop Audio' : 'Listen to Explanation'}</span>
              </button>
            </div>

            {/* Meaning */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                Meaning & Purpose
              </h4>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                {activeModalTerm.meaning}
              </p>
            </div>

            {/* Where it appears */}
            <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', marginBottom: '20px' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '2px' }}>Where it appears:</div>
              <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{activeModalTerm.whereItAppears}</div>
            </div>

            {/* Reference Interval */}
            {activeModalTerm.referenceRange && (
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Standard Reference Interval
                </h4>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                  {activeModalTerm.referenceRange} {activeModalTerm.unit ? `(${activeModalTerm.unit})` : ''}
                </div>
              </div>
            )}

            {/* High vs Low Meanings */}
            {(activeModalTerm.highExplanation || activeModalTerm.lowExplanation) && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '20px' }}>
                {activeModalTerm.highExplanation && (
                  <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--status-attention-bg)', border: '1px solid var(--status-attention-border)' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--status-attention)', marginBottom: '4px' }}>
                      What High Means:
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)', lineHeight: 1.45 }}>
                      {activeModalTerm.highExplanation}
                    </div>
                  </div>
                )}
                {activeModalTerm.lowExplanation && (
                  <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--status-warning-bg)', border: '1px solid var(--status-warning-border)' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--status-warning)', marginBottom: '4px' }}>
                      What Low Means:
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)', lineHeight: 1.45 }}>
                      {activeModalTerm.lowExplanation}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* When to Discuss with Doctor */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                When to Discuss with a Professional
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {activeModalTerm.whenToDiscuss}
              </p>
            </div>

            {/* Related Terms */}
            {activeModalTerm.relatedTerms && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '20px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>Related:</span>
                {activeModalTerm.relatedTerms.map((rt) => (
                  <span key={rt} style={{ fontSize: '0.8rem', padding: '2px 8px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                    {rt}
                  </span>
                ))}
              </div>
            )}

            {/* Disclaimer */}
            <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', borderLeft: '4px solid var(--brand-primary)', fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <AlertCircle size={16} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
              <span>{activeModalTerm.disclaimer}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
