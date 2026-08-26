export interface ToolDefinition {
  id: string;
  name: string;
  category: 'calculators' | 'medical_guides' | 'cardiac_metabolic';
  icon: string;
  description: string;
  badge?: string;
  disclaimer: string;
}

export const FREE_TOOLS_LIST: ToolDefinition[] = [
  {
    id: 'bmi-calculator',
    name: 'BMI Calculator & Body Health Guide',
    category: 'calculators',
    icon: 'Scale',
    description: 'Calculate your Body Mass Index (BMI), ideal weight range, and practical lifestyle guidance based on WHO standards.',
    badge: 'Popular',
    disclaimer: 'BMI is a general screening tool and does not differentiate between muscle mass and fat mass.'
  },
  {
    id: 'age-calculator',
    name: 'Age & Medical Milestone Calculator',
    category: 'calculators',
    icon: 'Calendar',
    description: 'Calculate your precise age in years, months, and days alongside recommended age-specific preventative health screenings.',
    badge: 'Essential',
    disclaimer: 'Preventative guidelines are for educational planning; discuss screening schedules with your family doctor.'
  },
  {
    id: 'blood-sugar-tool',
    name: 'Blood Sugar Information & Analyzer',
    category: 'cardiac_metabolic',
    icon: 'Activity',
    description: 'Enter your Fasting, Post-Meal, or Random blood sugar to instantly check where you fall on the normal/prediabetes scale.',
    badge: 'Clinical',
    disclaimer: 'For educational interpretation. Single blood glucose spikes can occur with acute stress or illness.'
  },
  {
    id: 'hemoglobin-tool',
    name: 'Hemoglobin & Anemia Indicator',
    category: 'medical_guides',
    icon: 'Droplet',
    description: 'Assess your hemoglobin reading against age and gender reference intervals and understand anemia classifications.',
    badge: 'Clinical',
    disclaimer: 'Hemoglobin results should always be paired with RBC indices and clinical evaluation.'
  },
  {
    id: 'cbc-guide-tool',
    name: 'Interactive CBC Guide & Range Explorer',
    category: 'medical_guides',
    icon: 'FileText',
    description: 'Explore the Complete Blood Count (CBC) test components, interactively test values for Hb, WBC, and Platelets.',
    badge: 'Interactive',
    disclaimer: 'Educational guide. Individual laboratory reference ranges may slightly vary.'
  },
  {
    id: 'tsh-thyroid-tool',
    name: 'TSH & Thyroid Health Explainer',
    category: 'medical_guides',
    icon: 'Sparkles',
    description: 'Understand what your TSH level means: Hypothyroidism, Subclinical Thyroid, or Hyperthyroidism.',
    badge: 'Hormone',
    disclaimer: 'Thyroid hormones fluctuate; your doctor will evaluate Free T3 and Free T4 alongside TSH.'
  },
  {
    id: 'creatinine-egfr-tool',
    name: 'Creatinine & eGFR Kidney Health Estimator',
    category: 'medical_guides',
    icon: 'Shield',
    description: 'Estimate your kidney filtration capacity (eGFR) and understand serum creatinine levels simply.',
    badge: 'Kidney',
    disclaimer: 'eGFR formulas provide estimations and are interpreted by nephrologists in full clinical context.'
  },
  {
    id: 'hba1c-converter-tool',
    name: 'HbA1c to Average Blood Sugar (eAG) Converter',
    category: 'cardiac_metabolic',
    icon: 'TrendingUp',
    description: 'Convert your 3-month HbA1c percentage into estimated average blood glucose in mg/dL and understand diabetes management.',
    badge: 'Diabetes',
    disclaimer: 'eAG is an estimated 90-day average and does not replace continuous glucose monitoring or daily logs.'
  },
  {
    id: 'lipid-risk-tool',
    name: 'Lipid Profile & Cholesterol Risk Evaluator',
    category: 'cardiac_metabolic',
    icon: 'Heart',
    description: 'Analyze your Total Cholesterol, LDL, HDL, and Triglycerides to calculate cardiovascular risk ratios.',
    badge: 'Heart',
    disclaimer: 'Cardiovascular risk involves blood pressure, smoking status, and family history in addition to lipids.'
  },
  {
    id: 'blood-pressure-tool',
    name: 'Blood Pressure Category & Stage Analyzer',
    category: 'cardiac_metabolic',
    icon: 'HeartPulse',
    description: 'Check whether your Systolic and Diastolic blood pressure readings are Normal, Elevated, Stage 1, or Stage 2 Hypertension.',
    badge: 'Vitals',
    disclaimer: 'Single elevated readings should be re-measured after 5 minutes of rest before drawing clinical conclusions.'
  }
];
