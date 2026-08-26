import React, { useState, useMemo } from 'react';
import { Search, Volume2, ArrowRight, X, Sparkles, BookOpen, AlertCircle } from 'lucide-react';
import { DICTIONARY_TERMS } from '../data/dictionary';
import { DictionaryTerm, Language } from '../types';
import { ttsService } from '../services/ttsService';

interface ExplainTermSearchProps {
  currentLanguage: Language;
  onSelectTerm?: (termId: string) => void;
  onNavigateToDictionary?: () => void;
}

export const ExplainTermSearch: React.FC<ExplainTermSearchProps> = ({
  currentLanguage,
  onSelectTerm,
  onNavigateToDictionary,
}) => {
  const [query, setQuery] = useState('');
  const [activeModalTerm, setActiveModalTerm] = useState<DictionaryTerm | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const filteredTerms = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return DICTIONARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        (item.fullName && item.fullName.toLowerCase().includes(q)) ||
        item.meaning.toLowerCase().includes(q) ||
        (item.relatedTerms && item.relatedTerms.some((t) => t.toLowerCase().includes(q)))
    ).slice(0, 6);
  }, [query]);

  const handleOpenTerm = (term: DictionaryTerm) => {
    setActiveModalTerm(term);
    if (onSelectTerm) onSelectTerm(term.id);
  };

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
    <div style={{ width: '100%', margin: '0 auto' }}>
      <div 
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-xl)',
          padding: '24px 28px',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Sparkles size={18} color="var(--brand-primary)" />
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Instant Term Explainer
          </span>
        </div>

        <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
          Don't understand a word in your report?
        </h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
          Type any medical, lab, vehicle, or legal abbreviation to get a crystal-clear explanation in seconds.
        </p>

        {/* Search Input Box */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'var(--bg-subtle)',
              border: '2px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '6px 14px',
              transition: 'border-color 0.2s ease',
            }}
          >
            <Search size={20} color="var(--text-muted)" style={{ marginRight: '10px' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter a medical or technical term (e.g. Creatinine, TSH, Platelets, FIR, Deductible)..."
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                fontSize: '1rem',
                padding: '8px 0',
              }}
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                style={{ color: 'var(--text-muted)', padding: '4px' }}
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Instant Dropdown Results */}
          {filteredTerms.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '105%',
                left: 0,
                right: 0,
                backgroundColor: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-xl)',
                zIndex: 40,
                maxHeight: '320px',
                overflowY: 'auto',
                padding: '6px',
              }}
            >
              {filteredTerms.map((term) => (
                <button
                  key={term.id}
                  onClick={() => handleOpenTerm(term)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'background-color 0.15s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-subtle)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      {term.term}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {term.meaning}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--brand-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Explain <ArrowRight size={14} />
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Popular Searches:</span>
          {['Hemoglobin', 'Creatinine', 'TSH', 'Platelets', 'HbA1c', 'SGPT', 'FIR', 'Deductible'].map((chip) => (
            <button
              key={chip}
              onClick={() => {
                setQuery(chip);
                const found = DICTIONARY_TERMS.find((d) => d.term.toLowerCase().includes(chip.toLowerCase()));
                if (found) handleOpenTerm(found);
              }}
              style={{
                fontSize: '0.82rem',
                padding: '4px 10px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                fontWeight: 500,
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--brand-primary)';
                e.currentTarget.style.color = 'var(--brand-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Term Detail Modal Popover */}
      {activeModalTerm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setActiveModalTerm(null)}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '650px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '28px',
              boxShadow: 'var(--shadow-xl)',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <span className="status-badge normal" style={{ marginBottom: '6px' }}>
                  {activeModalTerm.category.toUpperCase()} TERM
                </span>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {activeModalTerm.term}
                </h2>
                {activeModalTerm.fullName && activeModalTerm.fullName !== activeModalTerm.term && (
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {activeModalTerm.fullName}
                  </div>
                )}
              </div>
              <button
                onClick={() => setActiveModalTerm(null)}
                style={{ padding: '6px', borderRadius: '50%', backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Listen to Meaning audio button */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <button
                className="btn-secondary"
                onClick={() => handleSpeak(`${activeModalTerm.term}. ${activeModalTerm.meaning} ${activeModalTerm.referenceRange ? 'Standard range is ' + activeModalTerm.referenceRange : ''}`)}
                style={{ fontSize: '0.85rem', padding: '6px 14px' }}
              >
                <Volume2 size={16} color="var(--brand-primary)" />
                <span>{isSpeaking ? 'Stop Audio' : 'Listen to Explanation'}</span>
              </button>
            </div>

            {/* Meaning Section */}
            <div style={{ marginBottom: '18px' }}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                Simple Meaning
              </h4>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                {activeModalTerm.meaning}
              </p>
            </div>

            {/* Where It Appears */}
            <div style={{ marginBottom: '18px', padding: '12px 16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Where it appears: </span>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>{activeModalTerm.whereItAppears}</span>
            </div>

            {/* Reference Range & Units */}
            {activeModalTerm.referenceRange && (
              <div style={{ marginBottom: '18px' }}>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Standard Reference Interval
                </h4>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--brand-primary)' }}>
                  {activeModalTerm.referenceRange} {activeModalTerm.unit ? `(${activeModalTerm.unit})` : ''}
                </div>
              </div>
            )}

            {/* High vs Low Meanings */}
            {(activeModalTerm.highExplanation || activeModalTerm.lowExplanation) && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                {activeModalTerm.highExplanation && (
                  <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--status-attention-bg)', border: '1px solid var(--status-attention-border)' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--status-attention)', marginBottom: '4px' }}>
                      If High:
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                      {activeModalTerm.highExplanation}
                    </div>
                  </div>
                )}
                {activeModalTerm.lowExplanation && (
                  <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--status-warning-bg)', border: '1px solid var(--status-warning-border)' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--status-warning)', marginBottom: '4px' }}>
                      If Low:
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                      {activeModalTerm.lowExplanation}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* When to Discuss with Doctor */}
            <div style={{ marginBottom: '18px' }}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                When to Discuss with a Professional
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {activeModalTerm.whenToDiscuss}
              </p>
            </div>

            {/* Educational Disclaimer */}
            <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', borderLeft: '4px solid var(--brand-primary)', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <AlertCircle size={16} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
              <span>{activeModalTerm.disclaimer}</span>
            </div>

            {/* View In Dictionary Link */}
            {onNavigateToDictionary && (
              <div style={{ marginTop: '20px', textAlign: 'right' }}>
                <button
                  onClick={() => {
                    setActiveModalTerm(null);
                    onNavigateToDictionary();
                  }}
                  style={{ color: 'var(--brand-primary)', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <BookOpen size={16} /> Open Full Report Dictionary →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
