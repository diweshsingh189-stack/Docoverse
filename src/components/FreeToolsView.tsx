import React, { useState } from 'react';
import { 
  Scale, 
  Calendar, 
  Activity, 
  Droplet, 
  FileText, 
  Sparkles, 
  Shield, 
  TrendingUp, 
  Heart, 
  HeartPulse,
  Info,
  CheckCircle2,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { Language } from '../types';
import { FREE_TOOLS_LIST, ToolDefinition } from '../data/tools';

interface FreeToolsViewProps {
  currentLanguage: Language;
  onOpenUpload: () => void;
  onNavigateToRanges?: () => void;
}

export const FreeToolsView: React.FC<FreeToolsViewProps> = ({
  currentLanguage,
  onOpenUpload,
  onNavigateToRanges,
}) => {
  const [selectedToolId, setSelectedToolId] = useState<string>('bmi-calculator');

  // Tool 1: BMI Calculator States
  const [bmiHeight, setBmiHeight] = useState<number>(170); // cm
  const [bmiWeight, setBmiWeight] = useState<number>(68); // kg

  // Tool 2: Age Calculator States
  const [birthDate, setBirthDate] = useState<string>('1994-05-15');

  // Tool 3: Blood Sugar Analyzer States
  const [sugarType, setSugarType] = useState<'fasting' | 'pp' | 'random'>('fasting');
  const [sugarValue, setSugarValue] = useState<number>(95);

  // Tool 4: Hemoglobin Analyzer States
  const [hbGender, setHbGender] = useState<'male' | 'female'>('male');
  const [hbValue, setHbValue] = useState<number>(13.5);

  // Tool 5: CBC Explorer States
  const [cbcParam, setCbcParam] = useState<'hb' | 'wbc' | 'platelets'>('wbc');
  const [cbcValue, setCbcValue] = useState<number>(7500);

  // Tool 6: TSH Explainer States
  const [tshValue, setTshValue] = useState<number>(2.4);

  // Tool 7: Creatinine / eGFR States
  const [egfrAge, setEgfrAge] = useState<number>(45);
  const [egfrGender, setEgfrGender] = useState<'male' | 'female'>('male');
  const [serumCreatinine, setSerumCreatinine] = useState<number>(0.9);

  // Tool 8: HbA1c to eAG States
  const [hba1cValue, setHba1cValue] = useState<number>(5.6);

  // Tool 9: Lipid Profile Risk States
  const [totalChol, setTotalChol] = useState<number>(190);
  const [hdlChol, setHdlChol] = useState<number>(45);
  const [ldlChol, setLdlChol] = useState<number>(115);
  const [triglycerides, setTriglycerides] = useState<number>(140);

  // Tool 10: Blood Pressure States
  const [systolic, setSystolic] = useState<number>(118);
  const [diastolic, setDiastolic] = useState<number>(78);

  const activeTool = FREE_TOOLS_LIST.find((t) => t.id === selectedToolId) || FREE_TOOLS_LIST[0];

  // Helper Calculations
  // BMI
  const bmi = (bmiWeight / ((bmiHeight / 100) * (bmiHeight / 100))).toFixed(1);
  const bmiNum = parseFloat(bmi);
  let bmiCategory = 'Normal Weight';
  let bmiColor = 'var(--status-normal)';
  let bmiBg = 'var(--status-normal-bg)';
  if (bmiNum < 18.5) {
    bmiCategory = 'Underweight';
    bmiColor = 'var(--status-attention)';
    bmiBg = 'var(--status-attention-bg)';
  } else if (bmiNum >= 25 && bmiNum < 30) {
    bmiCategory = 'Overweight';
    bmiColor = 'var(--status-attention)';
    bmiBg = 'var(--status-attention-bg)';
  } else if (bmiNum >= 30) {
    bmiCategory = 'Obesity Range';
    bmiColor = 'var(--status-warning)';
    bmiBg = 'var(--status-warning-bg)';
  }

  // Age Calculator
  const calcAge = () => {
    if (!birthDate) return { years: 0, months: 0, days: 0 };
    const birth = new Date(birthDate);
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    if (days < 0) {
      months--;
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    return { years, months, days };
  };
  const ageObj = calcAge();

  // Blood Sugar
  let sugarCategory = 'Normal Glucose';
  let sugarBadge = 'normal';
  if (sugarType === 'fasting') {
    if (sugarValue < 70) { sugarCategory = 'Low (Hypoglycemia)'; sugarBadge = 'warning'; }
    else if (sugarValue <= 99) { sugarCategory = 'Normal Fasting (< 100 mg/dL)'; sugarBadge = 'normal'; }
    else if (sugarValue <= 125) { sugarCategory = 'Prediabetes Range (100-125 mg/dL)'; sugarBadge = 'attention'; }
    else { sugarCategory = 'Diabetes Indicator (≥ 126 mg/dL)'; sugarBadge = 'warning'; }
  } else if (sugarType === 'pp') {
    if (sugarValue < 140) { sugarCategory = 'Normal Post-Prandial (< 140 mg/dL)'; sugarBadge = 'normal'; }
    else if (sugarValue <= 199) { sugarCategory = 'Impaired Glucose Tolerance (140-199 mg/dL)'; sugarBadge = 'attention'; }
    else { sugarCategory = 'Diabetes Indicator (≥ 200 mg/dL)'; sugarBadge = 'warning'; }
  }

  // Hemoglobin
  let hbCategory = 'Normal Hemoglobin';
  let hbBadge = 'normal';
  const minNormalHb = hbGender === 'male' ? 13.0 : 12.0;
  if (hbValue < 8.0) { hbCategory = 'Severe Anemia'; hbBadge = 'warning'; }
  else if (hbValue < 10.0) { hbCategory = 'Moderate Anemia'; hbBadge = 'warning'; }
  else if (hbValue < minNormalHb) { hbCategory = 'Mild Anemia'; hbBadge = 'attention'; }
  else if (hbValue > 17.5) { hbCategory = 'Elevated (Polycythemia)'; hbBadge = 'attention'; }

  // eGFR (CKD-EPI approx)
  const calcEgfr = () => {
    const k = egfrGender === 'female' ? 0.7 : 0.9;
    const a = egfrGender === 'female' ? -0.329 : -0.411;
    const minVal = Math.min(serumCreatinine / k, 1);
    const maxVal = Math.max(serumCreatinine / k, 1);
    const genderMult = egfrGender === 'female' ? 1.018 : 1.0;
    const gfr = 141 * Math.pow(minVal, a) * Math.pow(maxVal, -1.209) * Math.pow(0.9929, egfrAge) * genderMult;
    return Math.round(gfr);
  };
  const estimatedEgfr = calcEgfr();

  // HbA1c to eAG
  // Formula: eAG (mg/dL) = 28.7 * HbA1c - 46.7
  const calcEag = (hba1cValue * 28.7 - 46.7).toFixed(0);

  // Blood Pressure
  let bpCategory = 'Normal Blood Pressure';
  let bpBadge = 'normal';
  if (systolic >= 180 || diastolic >= 120) {
    bpCategory = 'Hypertensive Crisis (Seek Urgent Medical Care)';
    bpBadge = 'warning';
  } else if (systolic >= 140 || diastolic >= 90) {
    bpCategory = 'Stage 2 Hypertension';
    bpBadge = 'warning';
  } else if ((systolic >= 130 && systolic <= 139) || (diastolic >= 80 && diastolic <= 89)) {
    bpCategory = 'Stage 1 Hypertension';
    bpBadge = 'attention';
  } else if (systolic >= 120 && systolic <= 129 && diastolic < 80) {
    bpCategory = 'Elevated Blood Pressure';
    bpBadge = 'attention';
  }

  return (
    <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
      {/* Page Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-primary)', marginBottom: '12px' }}>
          <Sparkles size={16} />
          <span>10 Free Interactive Medical & Health Calculators</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
          Free Health & Document Tools
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto' }}>
          Instant, educational health tools and calculators to help you understand numbers before or after clinical consultations.
        </p>
      </div>

      {/* Main Grid: Tool Sidebar Navigation + Active Tool Workspace */}
      <div className="free-tools-layout">
        {/* Tool Selector Sidebar */}
        <div className="card free-tools-sidebar" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ padding: '6px 12px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Choose a Free Tool:
          </div>
          {FREE_TOOLS_LIST.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setSelectedToolId(tool.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: selectedToolId === tool.id ? 'var(--brand-primary)' : 'transparent',
                color: selectedToolId === tool.id ? '#ffffff' : 'var(--text-primary)',
                fontWeight: selectedToolId === tool.id ? 700 : 500,
                fontSize: '0.88rem',
                textAlign: 'left',
                transition: 'all 0.15s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.1rem' }}>
                  {tool.id.includes('bmi') ? '⚖️' :
                   tool.id.includes('age') ? '📅' :
                   tool.id.includes('sugar') ? '🩸' :
                   tool.id.includes('hemoglobin') ? '🩸' :
                   tool.id.includes('cbc') ? '📋' :
                   tool.id.includes('tsh') ? '🦋' :
                   tool.id.includes('creatinine') ? '🛡️' :
                   tool.id.includes('hba1c') ? '📈' :
                   tool.id.includes('lipid') ? '🫀' : '❤️'}
                </span>
                <span>{tool.name.split('&')[0].trim()}</span>
              </div>
              {tool.badge && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: selectedToolId === tool.id ? 'rgba(255,255,255,0.25)' : 'var(--bg-subtle)',
                    color: selectedToolId === tool.id ? '#ffffff' : 'var(--text-muted)',
                  }}
                >
                  {tool.badge}
                </span>
              )}
            </button>
          ))}

          {onNavigateToRanges && (
            <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
              <button
                onClick={onNavigateToRanges}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'rgba(14, 165, 233, 0.1)',
                  border: '1px solid rgba(14, 165, 233, 0.3)',
                  color: 'var(--brand-primary)',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>🩺</span>
                <span>Full Body Normal Range Chart</span>
              </button>
            </div>
          )}
        </div>

        {/* Active Tool Interactive Box */}
        <div className="card" style={{ padding: '32px' }}>
          {/* Tool Title & Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div>
              <span className="status-badge normal" style={{ marginBottom: '6px' }}>
                {activeTool.category.replace('_', ' ').toUpperCase()}
              </span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {activeTool.name}
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                {activeTool.description}
              </p>
            </div>
          </div>

          {/* 1. BMI CALCULATOR */}
          {selectedToolId === 'bmi-calculator' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                    Height: {bmiHeight} cm ({((bmiHeight * 0.393701) / 12).toFixed(1)} ft)
                  </label>
                  <input
                    type="range"
                    min="120"
                    max="220"
                    value={bmiHeight}
                    onChange={(e) => setBmiHeight(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--brand-primary)' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                    Weight: {bmiWeight} kg ({(bmiWeight * 2.20462).toFixed(0)} lbs)
                  </label>
                  <input
                    type="range"
                    min="35"
                    max="160"
                    value={bmiWeight}
                    onChange={(e) => setBmiWeight(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--brand-primary)' }}
                  />
                </div>
              </div>

              {/* BMI Result Showcase */}
              <div style={{ padding: '24px', borderRadius: 'var(--radius-lg)', backgroundColor: bmiBg, border: `1px solid ${bmiColor}`, textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Your Body Mass Index (BMI)</div>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: bmiColor, margin: '6px 0' }}>{bmi}</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>{bmiCategory}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                  Ideal weight range for your height ({bmiHeight} cm): <strong>{((18.5 * ((bmiHeight / 100) * (bmiHeight / 100)))).toFixed(0)} - {((24.9 * ((bmiHeight / 100) * (bmiHeight / 100)))).toFixed(0)} kg</strong>
                </div>
              </div>
            </div>
          )}

          {/* 2. AGE & MILESTONE CALCULATOR */}
          {selectedToolId === 'age-calculator' && (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                  Select Your Date of Birth:
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-medium)',
                    color: 'var(--text-primary)',
                    fontSize: '1rem',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', textAlign: 'center', marginBottom: '24px' }}>
                <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--brand-primary)' }}>{ageObj.years}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Years</div>
                </div>
                <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--brand-primary)' }}>{ageObj.months}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Months</div>
                </div>
                <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--brand-primary)' }}>{ageObj.days}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Days</div>
                </div>
              </div>

              <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Age-Specific Recommended Health Milestones:
                </div>
                <ul style={{ paddingLeft: '20px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <li>Annual Complete Blood Count (CBC) & Blood Pressure check</li>
                  <li>Fasting Blood Sugar & Lipid Profile screening (every 1–2 years for adults &gt; 30)</li>
                  <li>Thyroid (TSH) and Kidney (Creatinine) screening</li>
                </ul>
              </div>
            </div>
          )}

          {/* 3. BLOOD SUGAR ANALYZER */}
          {selectedToolId === 'blood-sugar-tool' && (
            <div>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                {(['fasting', 'pp', 'random'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSugarType(type)}
                    className="btn-secondary"
                    style={{
                      backgroundColor: sugarType === type ? 'var(--brand-primary)' : 'var(--bg-subtle)',
                      color: sugarType === type ? '#ffffff' : 'var(--text-primary)',
                      border: 'none',
                    }}
                  >
                    {type === 'fasting' ? 'Fasting (Overnight)' : type === 'pp' ? 'Post-Prandial (2 Hr Post-Meal)' : 'Random Sugar'}
                  </button>
                ))}
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                  Blood Glucose Reading: {sugarValue} mg/dL
                </label>
                <input
                  type="range"
                  min="40"
                  max="350"
                  value={sugarValue}
                  onChange={(e) => setSugarValue(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--brand-primary)' }}
                />
              </div>

              <div style={{ padding: '20px', borderRadius: 'var(--radius-lg)', backgroundColor: sugarBadge === 'normal' ? 'var(--status-normal-bg)' : sugarBadge === 'attention' ? 'var(--status-attention-bg)' : 'var(--status-warning-bg)', border: '1px solid var(--border-medium)', textAlign: 'center' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: sugarBadge === 'normal' ? 'var(--status-normal)' : sugarBadge === 'attention' ? 'var(--status-attention)' : 'var(--status-warning)' }}>
                  {sugarCategory}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Standard Fasting Target: 70–99 mg/dL | Standard Post-Meal: &lt; 140 mg/dL.
                </p>
              </div>
            </div>
          )}

          {/* 4. HEMOGLOBIN INDICATOR */}
          {selectedToolId === 'hemoglobin-tool' && (
            <div>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <button
                  onClick={() => setHbGender('male')}
                  className="btn-secondary"
                  style={{ backgroundColor: hbGender === 'male' ? 'var(--brand-primary)' : 'var(--bg-subtle)', color: hbGender === 'male' ? '#ffffff' : 'var(--text-primary)', border: 'none' }}
                >
                  Adult Male
                </button>
                <button
                  onClick={() => setHbGender('female')}
                  className="btn-secondary"
                  style={{ backgroundColor: hbGender === 'female' ? 'var(--brand-primary)' : 'var(--bg-subtle)', color: hbGender === 'female' ? '#ffffff' : 'var(--text-primary)', border: 'none' }}
                >
                  Adult Female
                </button>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                  Hemoglobin Level: {hbValue} g/dL
                </label>
                <input
                  type="range"
                  min="5"
                  max="20"
                  step="0.1"
                  value={hbValue}
                  onChange={(e) => setHbValue(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--brand-primary)' }}
                />
              </div>

              <div style={{ padding: '20px', borderRadius: 'var(--radius-lg)', backgroundColor: hbBadge === 'normal' ? 'var(--status-normal-bg)' : hbBadge === 'attention' ? 'var(--status-attention-bg)' : 'var(--status-warning-bg)', textAlign: 'center' }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: hbBadge === 'normal' ? 'var(--status-normal)' : hbBadge === 'attention' ? 'var(--status-attention)' : 'var(--status-warning)' }}>
                  {hbCategory}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Normal Reference Interval for {hbGender === 'male' ? 'Men: 13.0 - 17.0 g/dL' : 'Women: 12.0 - 15.5 g/dL'}.
                </p>
              </div>
            </div>
          )}

          {/* 5. INTERACTIVE CBC EXPLORER */}
          {selectedToolId === 'cbc-guide-tool' && (
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <button onClick={() => { setCbcParam('wbc'); setCbcValue(7500); }} className="btn-secondary" style={{ backgroundColor: cbcParam === 'wbc' ? 'var(--brand-primary)' : 'var(--bg-subtle)', color: cbcParam === 'wbc' ? '#ffffff' : 'var(--text-primary)' }}>
                  White Blood Cells (WBC)
                </button>
                <button onClick={() => { setCbcParam('platelets'); setCbcValue(250000); }} className="btn-secondary" style={{ backgroundColor: cbcParam === 'platelets' ? 'var(--brand-primary)' : 'var(--bg-subtle)', color: cbcParam === 'platelets' ? '#ffffff' : 'var(--text-primary)' }}>
                  Platelets (Clotting)
                </button>
              </div>

              {cbcParam === 'wbc' ? (
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                    WBC Count: {cbcValue.toLocaleString()} /µL
                  </label>
                  <input type="range" min="2000" max="25000" step="100" value={cbcValue} onChange={(e) => setCbcValue(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--brand-primary)' }} />
                  <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: cbcValue >= 4000 && cbcValue <= 11000 ? 'var(--status-normal-bg)' : 'var(--status-attention-bg)', marginTop: '14px', textAlign: 'center' }}>
                    <strong>{cbcValue >= 4000 && cbcValue <= 11000 ? 'Normal WBC (4,000 - 11,000)' : cbcValue > 11000 ? 'High WBC (Active Infection / Inflammation)' : 'Low WBC (Reduced Immunity)'}</strong>
                  </div>
                </div>
              ) : (
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                    Platelet Count: {cbcValue.toLocaleString()} /µL ({(cbcValue / 100000).toFixed(2)} Lakhs)
                  </label>
                  <input type="range" min="20000" max="600000" step="5000" value={cbcValue} onChange={(e) => setCbcValue(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--brand-primary)' }} />
                  <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: cbcValue >= 150000 && cbcValue <= 450000 ? 'var(--status-normal-bg)' : 'var(--status-warning-bg)', marginTop: '14px', textAlign: 'center' }}>
                    <strong>{cbcValue >= 150000 && cbcValue <= 450000 ? 'Healthy Normal Platelets (1.5 - 4.5 Lakhs)' : cbcValue < 150000 ? 'Thrombocytopenia (Low Platelets - Monitor Bleeding)' : 'Thrombocytosis (Elevated Platelets)'}</strong>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 6. TSH / THYROID EXPLAINER */}
          {selectedToolId === 'tsh-thyroid-tool' && (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                  Serum TSH: {tshValue} µIU/mL
                </label>
                <input type="range" min="0.1" max="15" step="0.1" value={tshValue} onChange={(e) => setTshValue(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--brand-primary)' }} />
              </div>

              <div style={{ padding: '20px', borderRadius: 'var(--radius-lg)', backgroundColor: tshValue >= 0.4 && tshValue <= 4.5 ? 'var(--status-normal-bg)' : 'var(--status-attention-bg)', textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: tshValue >= 0.4 && tshValue <= 4.5 ? 'var(--status-normal)' : 'var(--status-attention)' }}>
                  {tshValue >= 0.4 && tshValue <= 4.5 ? 'Euthyroid (Normal Thyroid Function)' : tshValue > 4.5 ? 'High TSH (Underactive Thyroid / Hypothyroidism indicator)' : 'Low TSH (Overactive Thyroid / Hyperthyroidism indicator)'}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Normal TSH reference interval is usually 0.4 to 4.5 µIU/mL.
                </p>
              </div>
            </div>
          )}

          {/* 7. CREATININE & eGFR ESTIMATOR */}
          {selectedToolId === 'creatinine-egfr-tool' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Gender</label>
                  <select value={egfrGender} onChange={(e) => setEgfrGender(e.target.value as 'male' | 'female')} style={{ width: '100%', padding: '8px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Age: {egfrAge}</label>
                  <input type="number" min="18" max="100" value={egfrAge} onChange={(e) => setEgfrAge(Number(e.target.value))} style={{ width: '100%', padding: '8px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Creatinine (mg/dL)</label>
                  <input type="number" step="0.1" min="0.2" max="10" value={serumCreatinine} onChange={(e) => setSerumCreatinine(Number(e.target.value))} style={{ width: '100%', padding: '8px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }} />
                </div>
              </div>

              <div style={{ padding: '24px', borderRadius: 'var(--radius-lg)', backgroundColor: estimatedEgfr >= 90 ? 'var(--status-normal-bg)' : estimatedEgfr >= 60 ? 'var(--status-attention-bg)' : 'var(--status-warning-bg)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>Estimated Glomerular Filtration Rate (eGFR)</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: estimatedEgfr >= 90 ? 'var(--status-normal)' : estimatedEgfr >= 60 ? 'var(--status-attention)' : 'var(--status-warning)' }}>
                  {estimatedEgfr} mL/min/1.73m²
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {estimatedEgfr >= 90 ? 'Normal / Optimal Kidney Filtration' : estimatedEgfr >= 60 ? 'Mildly Decreased Filtration' : 'Moderately Decreased Filtration (Consult Nephrologist)'}
                </div>
              </div>
            </div>
          )}

          {/* 8. HbA1c to eAG */}
          {selectedToolId === 'hba1c-converter-tool' && (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                  HbA1c Level: {hba1cValue}%
                </label>
                <input type="range" min="4.0" max="14.0" step="0.1" value={hba1cValue} onChange={(e) => setHba1cValue(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--brand-primary)' }} />
              </div>

              <div style={{ padding: '20px', borderRadius: 'var(--radius-lg)', backgroundColor: hba1cValue < 5.7 ? 'var(--status-normal-bg)' : hba1cValue <= 6.4 ? 'var(--status-attention-bg)' : 'var(--status-warning-bg)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Estimated 90-Day Average Glucose (eAG)</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: hba1cValue < 5.7 ? 'var(--status-normal)' : hba1cValue <= 6.4 ? 'var(--status-attention)' : 'var(--status-warning)' }}>
                  {calcEag} mg/dL
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                  {hba1cValue < 5.7 ? 'Normal Non-Diabetic' : hba1cValue <= 6.4 ? 'Prediabetes Range (Lifestyle Action Recommended)' : 'Diabetes Range (Requires Medical Management)'}
                </div>
              </div>
            </div>
          )}

          {/* 9. LIPID PROFILE EVALUATOR */}
          {selectedToolId === 'lipid-risk-tool' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Total Cholesterol (mg/dL)</label>
                  <input type="number" value={totalChol} onChange={(e) => setTotalChol(Number(e.target.value))} style={{ width: '100%', padding: '8px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>HDL Good Cholesterol (mg/dL)</label>
                  <input type="number" value={hdlChol} onChange={(e) => setHdlChol(Number(e.target.value))} style={{ width: '100%', padding: '8px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>LDL Bad Cholesterol (mg/dL)</label>
                  <input type="number" value={ldlChol} onChange={(e) => setLdlChol(Number(e.target.value))} style={{ width: '100%', padding: '8px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>Triglycerides (mg/dL)</label>
                  <input type="number" value={triglycerides} onChange={(e) => setTriglycerides(Number(e.target.value))} style={{ width: '100%', padding: '8px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-medium)', color: 'var(--text-primary)' }} />
                </div>
              </div>

              <div style={{ padding: '20px', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--bg-subtle)', textAlign: 'center' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total / HDL Cholesterol Ratio</div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: (totalChol / (hdlChol || 1)) < 4.5 ? 'var(--status-normal)' : 'var(--status-attention)' }}>
                  {(totalChol / (hdlChol || 1)).toFixed(2)}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {(totalChol / (hdlChol || 1)) < 4.5 ? 'Desirable Cardiac Ratio (< 4.5)' : 'Elevated Cardiac Ratio (> 4.5)'}
                </div>
              </div>
            </div>
          )}

          {/* 10. BLOOD PRESSURE CATEGORY */}
          {selectedToolId === 'blood-pressure-tool' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                    Systolic (Upper): {systolic} mmHg
                  </label>
                  <input type="range" min="80" max="220" value={systolic} onChange={(e) => setSystolic(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--brand-primary)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>
                    Diastolic (Lower): {diastolic} mmHg
                  </label>
                  <input type="range" min="50" max="140" value={diastolic} onChange={(e) => setDiastolic(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--brand-primary)' }} />
                </div>
              </div>

              <div style={{ padding: '24px', borderRadius: 'var(--radius-lg)', backgroundColor: bpBadge === 'normal' ? 'var(--status-normal-bg)' : bpBadge === 'attention' ? 'var(--status-attention-bg)' : 'var(--status-warning-bg)', textAlign: 'center' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: bpBadge === 'normal' ? 'var(--status-normal)' : bpBadge === 'attention' ? 'var(--status-attention)' : 'var(--status-warning)' }}>
                  {bpCategory}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Reading: <strong>{systolic}/{diastolic} mmHg</strong> (AHA Guidelines)
                </div>
              </div>
            </div>
          )}

          {/* Tool Disclaimer Alert */}
          <div style={{ marginTop: '28px', padding: '12px 16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', borderLeft: '4px solid var(--brand-primary)', fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Info size={16} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
            <span>{activeTool.disclaimer}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
