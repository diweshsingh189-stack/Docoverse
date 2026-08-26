import React, { useState } from 'react';
import { Building2, CheckCircle2, Send, ShieldCheck, Stethoscope, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface ForOrganizationsViewProps {
  currentLanguage: Language;
}

export const ForOrganizationsView: React.FC<ForOrganizationsViewProps> = ({ currentLanguage }) => {
  const [name, setName] = useState('');
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [orgType, setOrgType] = useState('Hospital / Clinic');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: '950px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-primary)', marginBottom: '12px' }}>
          <Building2 size={16} />
          <span>Institutional & Enterprise Solutions</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px' }}>
          {t.forOrgTitle}
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto' }}>
          {t.forOrgSubtitle}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'start' }}>
        {/* Value Proposition */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
              Why Healthcare Leaders Choose ReportSetu:
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <CheckCircle2 size={18} color="var(--status-normal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)' }}>Empowered Patient Health Literacy</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Patients understand discharge summaries, lab results, and medication guidelines in their native mother tongue.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <CheckCircle2 size={18} color="var(--status-normal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)' }}>Reduced Consultation Friction</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Pre-generated questions help doctors conduct faster, higher-quality clinical discussions.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <CheckCircle2 size={18} color="var(--status-normal)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)' }}>Zero Data Retention Compliance</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>HIPAA and DISHA-ready architecture that never stores patient PHI/PII on third-party servers.</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: '16px', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            <ShieldCheck size={16} color="var(--brand-primary)" style={{ verticalAlign: 'middle', marginRight: '6px' }} />
            ReportSetu partners with registered clinical laboratories, diagnostic chains, NGOs, and hospitals through standard private APIs and on-premise deployments.
          </div>
        </div>

        {/* Contact Form */}
        <div className="card" style={{ padding: '32px' }}>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                Contact Institutional Team
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                Fill out your details to discuss pilot integration or custom multilingual report deployment.
              </p>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dr. Rajesh Khanna"
                  style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Organization Name *</label>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="e.g. Metro Diagnostic Labs"
                  style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Work Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Organization Type</label>
                <select
                  value={orgType}
                  onChange={(e) => setOrgType(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }}
                >
                  <option value="Hospital / Clinic">Hospital / Clinic</option>
                  <option value="Diagnostic / Pathology Lab">Diagnostic / Pathology Lab</option>
                  <option value="Healthtech / Telemedicine">Healthtech / Telemedicine</option>
                  <option value="NGO / Public Health">NGO / Public Health</option>
                  <option value="Legal / Government">Legal / Government</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Message / Requirements</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your patient report simplification needs..."
                  style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '8px' }}>
                <Send size={16} /> Submit Institutional Inquiry
              </button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '32px 10px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'var(--status-normal-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--status-normal)' }}>
                <CheckCircle2 size={32} />
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
                Inquiry Received
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                Thank you, {name}. Our institutional partnerships team will reach out to <strong>{email}</strong> within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
