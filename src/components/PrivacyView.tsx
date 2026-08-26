import React from 'react';
import { ShieldCheck, Lock, EyeOff, Trash2, Server, FileLock2 } from 'lucide-react';
import { Language } from '../types';

interface PrivacyViewProps {
  currentLanguage: Language;
}

export const PrivacyView: React.FC<PrivacyViewProps> = () => {
  return (
    <div style={{ maxWidth: '850px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--status-normal)', marginBottom: '12px' }}>
          <ShieldCheck size={16} />
          <span>Strict Privacy & Zero Data Retention Charter</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
          Your Privacy is Our Core Foundation
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
          How we protect your medical records, personal documents, and personal identifiable information.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Core Commitments */}
        <div className="card" style={{ padding: '32px' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>
            Our 5 Non-Negotiable Privacy Guarantees:
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <EyeOff size={20} color="var(--brand-primary)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>1. No Permanent Storage of Your Reports</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.5 }}>
                  Uploaded documents, medical values, and generated explanations are processed in ephemeral session memory. Once your session ends or you click "Delete My Report", everything is completely purged.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Lock size={20} color="var(--status-normal)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>2. Zero Selling or Monetization of Health Data</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.5 }}>
                  We do not sell, rent, or trade your medical information to insurers, pharmaceutical companies, or third-party advertisers.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FileLock2 size={20} color="#f59e0b" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>3. No Public Report URLs or Search Indexing</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.5 }}>
                  Reports are never rendered as public web links. Search engines like Google, Bing, or Yahoo cannot index or crawl any user report.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Trash2 size={20} color="var(--status-warning)" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>4. Instant 1-Click Wipeout</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.5 }}>
                  Every report analysis dashboard includes a prominent "Delete My Report" button that wipes all browser memory and caches instantly.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '14px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Server size={20} color="#8b5cf6" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>5. PII-Stripped Sharing</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.5 }}>
                  When you use the "Share Sanitized Summary" tool, patient identifiers, hospital registration numbers, and doctor names are automatically stripped out before generating text.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Notice */}
        <div style={{ padding: '20px', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <strong>Privacy-Preserving Analytics:</strong> We only track anonymous aggregate metrics such as total visits, language preference selection, and general feedback ratings. No personal health records are sent to analytics trackers.
        </div>
      </div>
    </div>
  );
};
