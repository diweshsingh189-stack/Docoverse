export type Language = 
  | 'en' // English
  | 'hi' // हिन्दी (Hindi)
  | 'bn' // বাংলা (Bengali)
  | 'mr' // मराठी (Marathi)
  | 'ta' // தமிழ் (Tamil)
  | 'te' // తెలుగు (Telugu)
  | 'gu' // ગુજરાતી (Gujarati)
  | 'kn' // ಕನ್ನಡ (Kannada)
  | 'ml' // മലയാളം (Malayalam)
  | 'pa' // ਪੰਜਾਬੀ (Punjabi)
  | 'ur'; // اردو (Urdu)

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag?: string;
}

export type DocumentCategory = 
  | 'medical'
  | 'medical_blood'
  | 'medical_biochem'
  | 'medical_cardiac'
  | 'medical_diabetes'
  | 'medical_urine'
  | 'medical_imaging'
  | 'medical_prescription'
  | 'general_medical';

export type ResultStatus = 'normal' | 'attention' | 'warning';

export interface TestResultItem {
  test: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: ResultStatus;
  simpleExplanation: string;
  sourceText?: string;
  clinicalSignificance?: string;
}

export interface MedicalTermExplanation {
  term: string;
  simpleMeaning: string;
  importance: string;
}

export interface ReportAnalysis {
  id: string;
  title: string;
  documentType: string;
  category: DocumentCategory;
  dateOfReport?: string;
  patientOrSubjectName?: string;
  originalText: string;
  summary: string;
  importantFindings: string[];
  results: TestResultItem[];
  withinRangeCount: number;
  attentionCount: number;
  medicalTerms: MedicalTermExplanation[];
  doctorQuestions: string[];
  disclaimer: string;
  createdAt: number;
}

export interface DictionaryTerm {
  id: string;
  term: string;
  category: 'medical' | 'legal' | 'vehicle' | 'insurance' | 'property' | 'general';
  fullName?: string;
  pronunciation?: string;
  meaning: string;
  whereItAppears: string;
  unit?: string;
  referenceRange?: string;
  highExplanation?: string;
  lowExplanation?: string;
  whenToDiscuss: string;
  disclaimer: string;
  relatedTerms?: string[];
}

export interface ReportGuide {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  category: DocumentCategory;
  readTime: string;
  summary: string;
  keyTests: string[];
  steps: {
    title: string;
    description: string;
  }[];
  commonMistakes: string[];
  doctorDiscussionTips: string[];
  relatedTerms: string[];
}

export interface FeedbackSubmission {
  helpful: boolean;
  category?: string;
  comment?: string;
  timestamp: number;
}

export type HospitalType = 
  | 'Government / Apex Institute'
  | 'Private Multispecialty'
  | 'Super Specialty Centre'
  | 'Charitable / Non-Profit'
  | 'Specialized Research Institute';

export interface Hospital {
  id: string;
  name: string;
  type: HospitalType;
  established?: number;
  accreditations: string[];
  city: string;
  state: string;
  address: string;
  pincode: string;
  landmark?: string;
  phone: string;
  emergencyPhone: string;
  website: string;
  mapUrl: string;
  specialties: string[];
  facilities: string[];
  bedCapacity?: string;
  description: string;
}

