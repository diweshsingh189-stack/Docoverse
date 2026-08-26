import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Volume2, 
  VolumeX, 
  Share2, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  HelpCircle, 
  BookOpen, 
  Copy, 
  Printer, 
  X, 
  ThumbsUp, 
  ThumbsDown, 
  Send,
  Eye,
  Info,
  Sparkles,
  Stethoscope,
  ShieldCheck,
  Languages
} from 'lucide-react';
import { Language, ReportAnalysis, TestResultItem } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ttsService } from '../services/ttsService';
import { privacyStorage } from '../services/privacyStorage';
import confetti from 'canvas-confetti';

interface ReportDashboardProps {
  report: ReportAnalysis;
  currentLanguage: Language;
  onDeleteReport: () => void;
  onNavigateToDictionary?: (termId?: string) => void;
  onChangeLanguage?: (lang: Language) => void;
}

export const ReportDashboard: React.FC<ReportDashboardProps> = ({
  report,
  currentLanguage,
  onDeleteReport,
  onNavigateToDictionary,
  onChangeLanguage,
}) => {
  const [activeTab, setActiveTab] = useState<'explanation' | 'original'>('explanation');
  const [highlightedSource, setHighlightedSource] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  
  // Feedback states
  const [feedbackGiven, setFeedbackGiven] = useState<'yes' | 'no' | null>(null);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  useEffect(() => {
    const unsub = ttsService.subscribeState((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => {
      unsub();
      ttsService.stop();
    };
  }, []);

  const handleToggleVoice = () => {
    if (isSpeaking) {
      ttsService.stop();
    } else {
      const fullNarration = `${report.title}. ${report.summary}. ${report.importantFindings.join('. ')}. Please discuss these findings with your doctor.`;
      ttsService.speak(fullNarration, currentLanguage);
    }
  };

  const handleViewSource = (sourceSnippet?: string) => {
    setActiveTab('original');
    if (sourceSnippet) {
      setHighlightedSource(sourceSnippet);
    }
  };

  const handleCopyShare = () => {
    const shareText = privacyStorage.generateSanitizedShareText(report);
    navigator.clipboard.writeText(shareText);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleConfirmDelete = () => {
    privacyStorage.deleteActiveReport();
    setShowDeleteModal(false);
    onDeleteReport();
  };

  const handleFeedbackSubmit = (helpful: boolean) => {
    setFeedbackGiven(helpful ? 'yes' : 'no');
    privacyStorage.saveFeedback({
      helpful,
      category: report.category,
      comment: feedbackComment,
      timestamp: Date.now(),
    });

    if (helpful) {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.85 },
      });
    }
    setFeedbackSubmitted(true);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      {/* Top Header Card */}
      <div 
        className="glass-card" 
        style={{ 
          padding: '24px 28px', 
          marginBottom: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span className="status-badge normal" style={{ textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {report.documentType}
              </span>
              {report.dateOfReport && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Report Date: {report.dateOfReport}
                </span>
              )}
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {report.title}
            </h1>
            {report.patientOrSubjectName && (
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Target Subject: {report.patientOrSubjectName}
              </div>
            )}
          </div>

          {/* Action Buttons: Voice, Share, Delete */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              className={`btn-secondary ${isSpeaking ? 'active' : ''}`}
              onClick={handleToggleVoice}
              title="Listen to explanation in audio"
            >
              {isSpeaking ? <VolumeX size={17} color="var(--status-warning)" /> : <Volume2 size={17} color="var(--brand-primary)" />}
              <span>{isSpeaking ? t.stopVoice : t.listenVoice}</span>
            </button>

            <button
              className="btn-secondary"
              onClick={() => setShowShareModal(true)}
              title="Share sanitized summary"
            >
              <Share2 size={17} />
              <span>{t.shareExplanation}</span>
            </button>

            <button
              className="btn-danger"
              onClick={() => setShowDeleteModal(true)}
              title="Wipe report from memory"
            >
              <Trash2 size={16} />
              <span>{t.deleteReportBtn}</span>
            </button>
          </div>
        </div>

        {/* Status Metrics Bar */}
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="status-badge normal" style={{ fontSize: '0.88rem', padding: '6px 14px' }}>
              <CheckCircle size={15} />
              <span>{report.withinRangeCount} {t.withinRangeLabel}</span>
            </span>
          </div>

          {report.attentionCount > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="status-badge attention" style={{ fontSize: '0.88rem', padding: '6px 14px' }}>
                <AlertCircle size={15} />
                <span>{report.attentionCount} {t.needsAttentionLabel}</span>
              </span>
            </div>
          )}

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <ShieldCheck size={16} color="var(--status-normal)" />
            <span>Zero Data Retention Active</span>
          </div>
        </div>
      </div>

      {/* Tabs: Simple Explanation vs Original Report */}
      <div 
        style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '20px',
          borderBottom: '1px solid var(--border-medium)',
          paddingBottom: '2px',
        }}
      >
        <button
          onClick={() => setActiveTab('explanation')}
          style={{
            padding: '10px 20px',
            fontSize: '0.98rem',
            fontWeight: 700,
            color: activeTab === 'explanation' ? 'var(--brand-primary)' : 'var(--text-muted)',
            borderBottom: activeTab === 'explanation' ? '3px solid var(--brand-primary)' : '3px solid transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Sparkles size={17} />
          <span>{t.tabExplanation}</span>
        </button>

        <button
          onClick={() => setActiveTab('original')}
          style={{
            padding: '10px 20px',
            fontSize: '0.98rem',
            fontWeight: 700,
            color: activeTab === 'original' ? 'var(--brand-primary)' : 'var(--text-muted)',
            borderBottom: activeTab === 'original' ? '3px solid var(--brand-primary)' : '3px solid transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <FileText size={17} />
          <span>{t.tabOriginal}</span>
        </button>
      </div>

      {activeTab === 'explanation' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Executive Summary Card */}
          <div className="card" style={{ borderLeft: '4px solid var(--brand-primary)' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Info size={19} color="var(--brand-primary)" />
              <span>{t.summaryLabel}</span>
            </h3>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', lineHeight: 1.65 }}>
              {report.summary}
            </p>
          </div>

          {/* Important Findings */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={19} color="#f59e0b" />
              <span>{t.importantFindingsLabel}</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {report.importantFindings.map((finding, idx) => (
                <div 
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.94rem',
                    lineHeight: 1.5,
                  }}
                >
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-primary)', marginTop: '6px', flexShrink: 0 }} />
                  <span>{finding}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Test Results Table */}
          <div className="card" style={{ padding: '24px 0', overflow: 'hidden' }}>
            <div style={{ padding: '0 24px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Detailed Test & Parameter Analysis
              </h3>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Click "View Source" on any row to verify extracted text
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-medium)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '12px 20px', fontWeight: 700 }}>{t.testTableHeaders.test}</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700 }}>{t.testTableHeaders.value}</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700 }}>{t.testTableHeaders.unit}</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700 }}>{t.testTableHeaders.refRange}</th>
                    <th style={{ padding: '12px 20px', fontWeight: 700 }}>{t.testTableHeaders.explanation}</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textAlign: 'center' }}>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {report.results.map((row, idx) => (
                    <tr 
                      key={idx}
                      style={{ 
                        borderBottom: '1px solid var(--border-subtle)',
                        backgroundColor: idx % 2 === 0 ? 'var(--bg-surface)' : 'var(--bg-subtle)',
                        transition: 'background-color 0.15s ease',
                      }}
                    >
                      <td style={{ padding: '14px 20px', fontWeight: 700, color: 'var(--text-primary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span>{row.test}</span>
                          {row.status === 'attention' && (
                            <span className="status-badge attention" style={{ fontSize: '0.72rem', padding: '2px 6px' }}>
                              Check
                            </span>
                          )}
                          {row.status === 'warning' && (
                            <span className="status-badge warning" style={{ fontSize: '0.72rem', padding: '2px 6px' }}>
                              High Risk
                            </span>
                          )}
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px', fontWeight: 800, color: row.status === 'normal' ? 'var(--status-normal)' : 'var(--status-attention)' }}>
                        {row.value}
                      </td>
                      <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>
                        {row.unit}
                      </td>
                      <td style={{ padding: '14px 16px', color: 'var(--text-secondary)', fontWeight: 500 }}>
                        {row.referenceRange}
                      </td>
                      <td style={{ padding: '14px 20px', color: 'var(--text-primary)', lineHeight: 1.45 }}>
                        {row.simpleExplanation}
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <button
                          onClick={() => handleViewSource(row.sourceText || row.test)}
                          className="btn-secondary"
                          style={{ fontSize: '0.78rem', padding: '4px 8px', borderRadius: 'var(--radius-sm)' }}
                          title="Highlight in original report"
                        >
                          <Eye size={13} />
                          <span>Source</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Medical / Official Terms */}
          {report.medicalTerms && report.medicalTerms.length > 0 && (
            <div className="card">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BookOpen size={19} color="var(--brand-primary)" />
                <span>{t.medicalTermsLabel}</span>
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                {report.medicalTerms.map((term, idx) => (
                  <div 
                    key={idx}
                    style={{
                      padding: '14px 16px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-subtle)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--brand-primary)', fontSize: '0.98rem', marginBottom: '4px' }}>
                      {term.term}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '6px', lineHeight: 1.5 }}>
                      {term.simpleMeaning}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                      Clinical role: {term.importance}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Questions to Ask Your Doctor */}
          {report.doctorQuestions && report.doctorQuestions.length > 0 && (
            <div className="card" style={{ borderLeft: '4px solid #10b981' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Stethoscope size={20} color="#10b981" />
                <span>{t.doctorQuestionsLabel}</span>
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                Take this ready checklist to your next medical appointment to have a confident conversation:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {report.doctorQuestions.map((q, idx) => (
                  <label 
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-subtle)',
                      cursor: 'pointer',
                      fontSize: '0.92rem',
                    }}
                  >
                    <input type="checkbox" style={{ width: '16px', height: '16px', accentColor: 'var(--brand-primary)' }} />
                    <span style={{ color: 'var(--text-primary)' }}>{q}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Medical Safety Disclaimer Alert */}
          <div 
            style={{
              padding: '16px 20px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-medium)',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <AlertCircle size={24} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              <strong>Medical Disclaimer:</strong> {t.medicalDisclaimer}
            </div>
          </div>

          {/* Feedback System */}
          <div 
            className="card"
            style={{
              textAlign: 'center',
              padding: '24px',
            }}
          >
            {!feedbackSubmitted ? (
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '14px' }}>
                  {t.feedbackQuestion}
                </h4>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
                  <button
                    className="btn-secondary"
                    onClick={() => handleFeedbackSubmit(true)}
                    style={{ padding: '8px 18px', fontSize: '0.9rem' }}
                  >
                    <ThumbsUp size={16} color="var(--status-normal)" />
                    <span>{t.feedbackYes}</span>
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => setFeedbackGiven('no')}
                    style={{ padding: '8px 18px', fontSize: '0.9rem' }}
                  >
                    <ThumbsDown size={16} color="var(--status-warning)" />
                    <span>{t.feedbackNo}</span>
                  </button>
                </div>

                {feedbackGiven === 'no' && (
                  <div style={{ maxWidth: '500px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <textarea
                      value={feedbackComment}
                      onChange={(e) => setFeedbackComment(e.target.value)}
                      placeholder={t.feedbackImprovementPrompt}
                      rows={3}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border-medium)',
                        color: 'var(--text-primary)',
                        fontSize: '0.9rem',
                      }}
                    />
                    <button
                      className="btn-primary"
                      onClick={() => handleFeedbackSubmit(false)}
                      style={{ alignSelf: 'center', fontSize: '0.88rem', padding: '8px 20px' }}
                    >
                      <Send size={14} />
                      <span>{t.feedbackSubmit}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ color: 'var(--status-normal)', fontWeight: 600, fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <CheckCircle size={18} />
                <span>{t.feedbackThanks}</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Original Report Text Tab */
        <div className="card" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Original Raw Document OCR Stream
            </h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Verified OCR Text Extract
            </span>
          </div>

          {highlightedSource && (
            <div style={{ marginBottom: '16px', padding: '10px 14px', backgroundColor: 'var(--status-attention-bg)', border: '1px solid var(--status-attention-border)', borderRadius: 'var(--radius-md)', fontSize: '0.88rem', color: 'var(--status-attention)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Focusing on extracted source parameter: <strong>"{highlightedSource}"</strong></span>
              <button onClick={() => setHighlightedSource(null)} style={{ color: 'inherit' }}><X size={16} /></button>
            </div>
          )}

          <pre
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-md)',
              padding: '20px',
              fontFamily: 'monospace',
              fontSize: '0.9rem',
              color: 'var(--text-primary)',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              lineHeight: 1.6,
              maxHeight: '500px',
              overflowY: 'auto',
            }}
          >
            {report.originalText}
          </pre>
        </div>
      )}

      {/* Share Sanitized Modal */}
      {showShareModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1050,
            padding: '20px',
          }}
          onClick={() => setShowShareModal(false)}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '560px',
              width: '100%',
              padding: '28px',
              boxShadow: 'var(--shadow-xl)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Share2 size={20} color="var(--brand-primary)" />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  Share Sanitized Summary
                </h3>
              </div>
              <button onClick={() => setShowShareModal(false)} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>

            <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--status-normal-bg)', border: '1px solid var(--status-normal-border)', fontSize: '0.82rem', color: 'var(--status-normal)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} />
              <span>Personal details & ID numbers are automatically stripped for privacy.</span>
            </div>

            <textarea
              readOnly
              value={privacyStorage.generateSanitizedShareText(report)}
              rows={8}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.88rem',
                marginBottom: '20px',
                resize: 'none',
              }}
            />

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={handlePrint} style={{ fontSize: '0.9rem' }}>
                <Printer size={16} /> Print Report
              </button>
              <button className="btn-primary" onClick={handleCopyShare} style={{ fontSize: '0.9rem' }}>
                <Copy size={16} /> {copySuccess ? 'Copied to Clipboard!' : 'Copy Summary'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1050,
            padding: '20px',
          }}
          onClick={() => setShowDeleteModal(false)}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--status-warning-border)',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '480px',
              width: '100%',
              padding: '28px',
              boxShadow: 'var(--shadow-xl)',
              textAlign: 'center',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                backgroundColor: 'var(--status-warning-bg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                color: 'var(--status-warning)',
              }}
            >
              <Trash2 size={28} />
            </div>

            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              {t.deleteConfirmTitle}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              {t.deleteConfirmDesc}
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn-secondary" onClick={() => setShowDeleteModal(false)}>
                {t.cancelBtn}
              </button>
              <button className="btn-danger" onClick={handleConfirmDelete}>
                {t.deleteConfirmBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
