import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  Image as ImageIcon, 
  Sparkles, 
  Languages, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  ShieldCheck,
  Zap,
  Layers
} from 'lucide-react';
import { DocumentCategory, Language, ReportAnalysis } from '../types';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { TRANSLATIONS } from '../data/translations';
import { reportProcessor } from '../services/reportProcessor';

interface UploadViewProps {
  currentLanguage: Language;
  onAnalysisComplete: (report: ReportAnalysis) => void;
  onSelectSample: (sampleKey: string) => void;
}

export const UploadView: React.FC<UploadViewProps> = ({
  currentLanguage,
  onAnalysisComplete,
  onSelectSample,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [targetLang, setTargetLang] = useState<Language>(currentLanguage);
  const [category, setCategory] = useState<DocumentCategory | 'auto'>('auto');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStage, setCurrentStage] = useState(1);
  const [stageMessage, setStageMessage] = useState('');
  const [errorState, setErrorState] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = TRANSLATIONS[targetLang] || TRANSLATIONS.en;

  const categories: { id: DocumentCategory | 'auto'; label: string }[] = [
    { id: 'auto', label: '⚡ Auto Detect Medical Report (Only Medical: CBC, LFT, KFT, Lipid, Sugar, Thyroid, Scans, etc.)' },
    { id: 'medical_blood', label: '🩸 Blood & Hematology Medical Lab Report (Only Medical: CBC, Hemogram, Platelets, ESR, Blood Group)' },
    { id: 'medical_biochem', label: '🧪 Liver & Kidney Function Medical Lab Report (Only Medical: LFT, KFT / RFT, Creatinine, Bilirubin, Uric Acid)' },
    { id: 'medical_cardiac', label: '🫀 Lipid & Cardiac Profile Medical Lab Report (Only Medical: Cholesterol, Triglycerides, HDL, LDL, VLDL)' },
    { id: 'medical_diabetes', label: '🔬 Diabetes & Endocrine Medical Report (Only Medical: HbA1c, Fasting Glucose, T3, T4, TSH Thyroid)' },
    { id: 'medical_urine', label: '🧫 Urine, Stool & Pathology Medical Lab Report (Only Medical: Routine Urine, Microscopic, Stool, Culture)' },
    { id: 'medical_imaging', label: '🩻 Radiology & Diagnostic Imaging Medical Report (Only Medical: X-Ray, Ultrasound USG, CT Scan, MRI, ECG)' },
    { id: 'medical_prescription', label: '📋 Doctor Medical Prescription & Hospital Discharge Summary (Only Medical)' },
    { id: 'general_medical', label: '🩺 Comprehensive Full Body Medical Health Checkup Report (Only Medical)' },
  ];

  const validateMedicalFile = (file: File): boolean => {
    const fileName = file.name.toLowerCase();
    const nonMedicalKeywords = [
      'rc', 'vehicle', 'car', 'bike', 'motor', 'driving', 'licence', 'license', 'rto', 'challan', 'traffic',
      'fir', 'police', 'court', 'legal', 'lawyer', 'affidavit', 'deed', 'agreement', 'stamp_paper',
      'property', 'registry', 'electricity', 'bill', 'invoice', 'receipt', 'tax', 'itr',
      'salary', 'payslip', 'resume', 'cv', 'marksheet', 'degree', 'certificate', 'aadhaar', 'pan_card', 'passport', 'voter'
    ];

    const isNonMedical = nonMedicalKeywords.some(keyword => {
      const regex = new RegExp(`(^|[_\\-\\s\\.])${keyword}([_\\-\\s\\.]|$)`, 'i');
      return regex.test(fileName) || fileName.includes(keyword);
    });

    if (isNonMedical) {
      setErrorState('❌ Non-medical document detected. DocoVerse exclusively accepts and simplifies Medical & Health Reports (e.g. CBC Blood Test, LFT, KFT, Lipid Profile, Thyroid, Diabetes, Urine, Radiology, Prescriptions). Other documents cannot be accepted.');
      setSelectedFile(null);
      return false;
    }

    return true;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 15 * 1024 * 1024) {
        setErrorState('File size exceeds 15MB limit. Please upload a smaller medical report file.');
        return;
      }
      if (!validateMedicalFile(file)) {
        return;
      }
      setSelectedFile(file);
      setErrorState(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.size > 15 * 1024 * 1024) {
        setErrorState('File size exceeds 15MB limit. Please upload a smaller medical report file.');
        return;
      }
      if (!validateMedicalFile(file)) {
        return;
      }
      setSelectedFile(file);
      setErrorState(null);
    }
  };

  const handleStartAnalysis = async () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setErrorState(null);

    try {
      const result = await reportProcessor.processReport({
        file: selectedFile,
        language: targetLang,
        category: category,
        onProgress: (stageIdx, message) => {
          setCurrentStage(stageIdx);
          setStageMessage(message);
        },
      });

      setIsProcessing(false);
      onAnalysisComplete(result);
    } catch (err: any) {
      setIsProcessing(false);
      if (err?.message?.includes('NON_MEDICAL_DOCUMENT')) {
        setErrorState('❌ Non-medical document rejected. DocoVerse only accepts medical lab reports and health documents.');
      } else {
        setErrorState("We couldn't read this medical document. Please try a clearer image or PDF.");
      }
    }
  };

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        {/* Strictly Medical Notice Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            color: 'var(--status-normal)',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '14px',
          }}
        >
          <ShieldCheck size={16} />
          <span>🩺 Exclusively for Medical Lab & Health Reports</span>
        </div>

        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
          {t.uploadTitle}
        </h1>
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
          {t.uploadSubtitle}
        </p>
      </div>

      {/* Main Upload Box */}
      <div className="card" style={{ padding: '32px', marginBottom: '28px' }}>
        {/* Dropzone */}
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: '2px dashed var(--border-medium)',
            borderRadius: 'var(--radius-xl)',
            padding: '40px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            backgroundColor: selectedFile ? 'var(--status-normal-bg)' : 'var(--bg-subtle)',
            borderColor: selectedFile ? 'var(--status-normal)' : 'var(--border-medium)',
            transition: 'all 0.2s ease',
            marginBottom: '24px',
          }}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,image/png,image/jpeg,image/jpg"
            style={{ display: 'none' }}
          />

          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {selectedFile ? (
              <FileText size={32} color="var(--status-normal)" />
            ) : (
              <UploadCloud size={32} color="var(--brand-primary)" />
            )}
          </div>

          {selectedFile ? (
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {selectedFile.name}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {(selectedFile.size / 1024).toFixed(1)} KB • Ready to simplify
              </div>
              <div style={{ marginTop: '12px' }}>
                <span className="status-badge normal">File Loaded Successfully</span>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
                {t.dragDropText}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                {t.supportedFormats}
              </div>
              <button 
                type="button"
                className="btn-secondary" 
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                style={{ fontSize: '0.9rem' }}
              >
                {t.browseFiles}
              </button>
            </div>
          )}
        </div>

        {/* Configuration Row: Language & Category */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '28px' }}>
          {/* Target Explanation Language */}
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
              <Languages size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              {t.selectLanguageLabel}
            </label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value as Language)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-medium)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                fontWeight: 500,
              }}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} ({lang.name})
                </option>
              ))}
            </select>
          </div>

          {/* Medical Report Category / Auto Detect */}
          <div>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
              <Layers size={15} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              {t.selectCategoryLabel} <span style={{ color: 'var(--status-normal)', fontSize: '0.8rem', fontWeight: 600 }}>(Strictly Medical Only)</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as DocumentCategory | 'auto')}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-medium)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                fontWeight: 500,
              }}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
            <div style={{ fontSize: '0.78rem', color: 'var(--status-normal)', marginTop: '5px', fontWeight: 600 }}>
              🩺 Strictly Medical: Only medical & diagnostic lab reports accepted
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          className="btn-primary"
          onClick={handleStartAnalysis}
          disabled={!selectedFile || isProcessing}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '1.05rem',
            opacity: selectedFile ? 1 : 0.6,
            cursor: selectedFile ? 'pointer' : 'not-allowed',
          }}
        >
          <Sparkles size={20} />
          <span>{t.analyzeBtn}</span>
        </button>

        {/* Error Fallback */}
        {errorState && (
          <div
            style={{
              marginTop: '20px',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--status-warning-bg)',
              border: '1px solid var(--status-warning-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--status-warning)', fontSize: '0.92rem', fontWeight: 500 }}>
              <AlertTriangle size={20} />
              <span>{errorState}</span>
            </div>
            <button
              className="btn-secondary"
              onClick={() => {
                setErrorState(null);
                setSelectedFile(null);
              }}
              style={{ fontSize: '0.82rem', padding: '6px 12px' }}
            >
              <RotateCcw size={14} /> Try Again
            </button>
          </div>
        )}
      </div>

      {/* Quick Try Sample Section */}
      <div 
        style={{
          textAlign: 'center',
          padding: '24px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Don't have a report handy? Try pre-loaded verified sample medical reports:
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-secondary" onClick={() => onSelectSample('cbc')} style={{ fontSize: '0.85rem' }}>
            🩸 Sample Blood CBC
          </button>
          <button className="btn-secondary" onClick={() => onSelectSample('lft')} style={{ fontSize: '0.85rem' }}>
            🧪 Sample Liver (LFT)
          </button>
          <button className="btn-secondary" onClick={() => onSelectSample('lipid')} style={{ fontSize: '0.85rem' }}>
            🫀 Sample Lipid Profile
          </button>
          <button className="btn-secondary" onClick={() => onSelectSample('kft')} style={{ fontSize: '0.85rem' }}>
            🔬 Sample Kidney (KFT)
          </button>
        </div>
      </div>

      {/* Interactive Multi-Stage Loading Modal */}
      {isProcessing && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1100,
            padding: '20px',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '520px',
              width: '100%',
              padding: '36px',
              boxShadow: 'var(--shadow-xl)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                background: 'var(--brand-gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: '#ffffff',
                boxShadow: '0 4px 20px var(--brand-glow)',
                animation: 'pulse 1.5s infinite',
              }}
            >
              <Zap size={32} />
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              Simplifying Your Report
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              {stageMessage || 'Analyzing parameters and extracting insights...'}
            </p>

            {/* Animated Progress Bar */}
            <div
              style={{
                width: '100%',
                height: '8px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--bg-subtle)',
                overflow: 'hidden',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  width: `${(currentStage / 5) * 100}%`,
                  height: '100%',
                  background: 'var(--brand-gradient)',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>

            {/* 5 Stages Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left' }}>
              {[
                { stage: 1, text: t.loadingStages.stage1 },
                { stage: 2, text: t.loadingStages.stage2 },
                { stage: 3, text: t.loadingStages.stage3 },
                { stage: 4, text: t.loadingStages.stage4 },
                { stage: 5, text: t.loadingStages.stage5 },
              ].map((s) => (
                <div
                  key={s.stage}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '0.85rem',
                    color: currentStage >= s.stage ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontWeight: currentStage === s.stage ? 700 : 400,
                  }}
                >
                  <CheckCircle2
                    size={16}
                    color={
                      currentStage > s.stage
                        ? 'var(--status-normal)'
                        : currentStage === s.stage
                        ? 'var(--brand-primary)'
                        : 'var(--border-strong)'
                    }
                  />
                  <span>{s.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
