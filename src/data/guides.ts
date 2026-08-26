import { ReportGuide } from '../types';

export const REPORT_GUIDES: ReportGuide[] = [
  {
    id: 'cbc-report',
    slug: 'cbc-report',
    title: 'How to Read a Complete Blood Count (CBC) Report',
    subtitle: 'Understand your Hemoglobin, WBC, Platelets, and RBC without confusion.',
    category: 'medical',
    readTime: '4 min read',
    summary: 'A Complete Blood Count (CBC) is the most common blood test. It measures the three main cellular components of blood: oxygen carriers (RBC & Hemoglobin), infection fighters (WBC), and clotting cells (Platelets).',
    keyTests: ['Hemoglobin (Hb)', 'Total WBC (TLC)', 'Platelet Count', 'RBC Count', 'Hematocrit / PCV', 'MCV / MCH / MCHC'],
    steps: [
      {
        title: 'Step 1: Check Hemoglobin & RBC (Oxygen Level)',
        description: 'Look at your Hemoglobin first. Healthy adult men usually have 13.5–17.5 g/dL and women 12.0–15.5 g/dL. Lower values indicate anemia, leading to fatigue and breathlessness. Check MCV to see if red blood cells are small (microcytic, often iron deficiency) or large (macrocytic, often B12 deficiency).'
      },
      {
        title: 'Step 2: Check Total WBC & Differential Count (Infection Fighters)',
        description: 'Total WBC is normally 4,000–11,000 /µL. High WBC (especially high Neutrophils) often points to bacterial infection, while high Lymphocytes or Monocytes can point to viral infections. High Eosinophils suggest allergies or parasites.'
      },
      {
        title: 'Step 3: Check Platelet Count (Clotting Security)',
        description: 'Platelets should be between 1.5 Lakh and 4.5 Lakhs (150,000–450,000 /µL). Low platelets (< 150,000) occur during dengue, malaria, or viral fevers and require close monitoring to prevent bleeding.'
      }
    ],
    commonMistakes: [
      'Panicking over slight deviations (e.g. Platelets 1.45 Lakhs vs 1.50 Lakh reference). Minor variations are often normal.',
      'Assuming high WBC is always a severe bacterial infection — acute emotional stress or strenuous gym exercise can also temporarily raise WBC.',
      'Comparing your numbers to someone else of a different age or gender.'
    ],
    doctorDiscussionTips: [
      '"Is my low hemoglobin due to dietary iron deficiency or something else?"',
      '"Do I need a repeat platelet test after 48 hours?"',
      '"Should I take an iron or B12 supplement based on these RBC indices?"'
    ],
    relatedTerms: ['hemoglobin', 'wbc', 'platelets', 'rbc', 'esr']
  },
  {
    id: 'lft-report',
    slug: 'lft-report',
    title: 'How to Read a Liver Function Test (LFT) Report',
    subtitle: 'Learn what Bilirubin, SGPT (ALT), SGOT (AST), and Alkaline Phosphatase reveal about your liver health.',
    category: 'medical',
    readTime: '5 min read',
    summary: 'A Liver Function Test evaluates how well your liver produces proteins, clears waste like bilirubin, and responds to cellular stress or medication effects.',
    keyTests: ['Bilirubin (Total, Direct, Indirect)', 'SGPT (ALT)', 'SGOT (AST)', 'Alkaline Phosphatase (ALP)', 'Total Protein & Albumin'],
    steps: [
      {
        title: 'Step 1: Check Bilirubin (Jaundice & Bile Drainage)',
        description: 'Total Bilirubin is typically under 1.2 mg/dL. Higher levels cause yellowish discoloration in eyes and skin (jaundice). Elevated Direct Bilirubin can indicate bile duct blockage, while high Indirect Bilirubin can mean rapid breakdown of red blood cells.'
      },
      {
        title: 'Step 2: Check Liver Enzymes (SGPT & SGOT)',
        description: 'SGPT (ALT) and SGOT (AST) are enzymes inside liver cells. Normal values are usually below 45–50 U/L. Mild elevations (50–120 U/L) are very common with fatty liver (NAFLD), alcohol consumption, or routine medications like statins or paracetamol.'
      },
      {
        title: 'Step 3: Check Albumin & Protein (Liver Synthesis Ability)',
        description: 'Serum Albumin (normally 3.5–5.0 g/dL) measures the liver\'s ability to manufacture vital proteins. Low albumin can cause water retention and leg swelling.'
      }
    ],
    commonMistakes: [
      'Assuming slightly elevated SGPT means irreversible liver damage — in most cases, it is reversible Grade-1 fatty liver manageable with diet and weight loss.',
      'Ignoring alcohol and heavy medication intake in the 48 hours before testing, which falsely elevates liver enzymes.'
    ],
    doctorDiscussionTips: [
      '"Do these enzyme levels indicate fatty liver, and do I need an abdominal ultrasound?"',
      '"Should I modify my current medications or supplements?"'
    ],
    relatedTerms: ['sgpt', 'sgot', 'bilirubin']
  },
  {
    id: 'kft-report',
    slug: 'kft-report',
    title: 'How to Read a Kidney Function Test (KFT / RFT) Report',
    subtitle: 'A simple guide to Serum Creatinine, Blood Urea, BUN, and eGFR.',
    category: 'medical',
    readTime: '4 min read',
    summary: 'Kidney Function Tests measure waste products in your bloodstream that your kidneys are responsible for filtering out into urine.',
    keyTests: ['Serum Creatinine', 'Blood Urea Nitrogen (BUN)', 'Uric Acid', 'eGFR (Estimated Filtration Rate)', 'Electrolytes (Sodium, Potassium)'],
    steps: [
      {
        title: 'Step 1: Check Serum Creatinine',
        description: 'Creatinine is the primary marker. Normal is 0.7–1.3 mg/dL for men and 0.5–1.1 mg/dL for women. If creatinine rises, it means kidneys may be filtering more slowly.'
      },
      {
        title: 'Step 2: Look at BUN / Urea and eGFR',
        description: 'eGFR calculates kidney filtering speed based on your age and creatinine. An eGFR above 90 is excellent; 60–89 is mildly decreased; below 60 requires doctor guidance.'
      },
      {
        title: 'Step 3: Review Uric Acid & Electrolytes',
        description: 'High Uric Acid (> 7.0 mg/dL) can form crystals in joints causing gout pain or kidney stones. Balanced Sodium and Potassium are essential for heart and nerve function.'
      }
    ],
    commonMistakes: [
      'Taking a heavy protein shake or intense weight training the day before testing, which can temporarily spike creatinine.',
      'Not drinking enough water before the test, as severe dehydration falsely raises both urea and creatinine.'
    ],
    doctorDiscussionTips: [
      '"Is my creatinine elevation due to mild dehydration or kidney strain?"',
      '"Should I do a 24-hour urine test or an ultrasound of the kidneys (KUB)?"'
    ],
    relatedTerms: ['creatinine', 'uric-acid']
  },
  {
    id: 'thyroid-report',
    slug: 'thyroid-report',
    title: 'How to Read a Thyroid Profile (T3, T4, TSH) Report',
    subtitle: 'Demystifying your thyroid gland and hormone metabolism.',
    category: 'medical',
    readTime: '4 min read',
    summary: 'Your thyroid gland at the base of your neck sets your body\'s metabolic speed. The pituitary gland in your brain regulates it using Thyroid Stimulating Hormone (TSH).',
    keyTests: ['TSH (Thyroid Stimulating Hormone)', 'Free T3 (FT3) / Total T3', 'Free T4 (FT4) / Total T4', 'Anti-TPO Antibodies'],
    steps: [
      {
        title: 'Step 1: Always check TSH first',
        description: 'Normal TSH is between 0.4 and 4.5 µIU/mL. Remember the "seesaw" rule: High TSH means your thyroid is underactive (Hypothyroidism), because the brain is shouting louder. Low TSH means your thyroid is overactive (Hyperthyroidism).'
      },
      {
        title: 'Step 2: Check Free T4 and Free T3',
        description: 'If TSH is high but Free T4 is normal, this is called Subclinical Hypothyroidism, very common and often managed with observation or low-dose medication.'
      }
    ],
    commonMistakes: [
      'Taking your thyroid pill right before your morning blood draw (consult your doctor: usually blood is drawn fasting before the pill).',
      'Thinking high TSH means you have too much thyroid hormone (it actually means you have too LITTLE thyroid hormone in your system).'
    ],
    doctorDiscussionTips: [
      '"Do I need medication for this TSH level, or should we recheck in 6 weeks?"',
      '"Could my weight gain or tiredness be linked to this result?"'
    ],
    relatedTerms: ['tsh']
  },
  {
    id: 'lipid-profile',
    slug: 'lipid-profile',
    title: 'How to Read a Lipid Profile (Cholesterol) Report',
    subtitle: 'Good vs Bad cholesterol: Total Cholesterol, LDL, HDL, and Triglycerides.',
    category: 'medical',
    readTime: '5 min read',
    summary: 'A Lipid Profile measures fats in your blood to evaluate your cardiovascular risk and guide diet, exercise, and preventative care.',
    keyTests: ['Total Cholesterol', 'LDL Cholesterol (Bad)', 'HDL Cholesterol (Good)', 'Triglycerides', 'VLDL Cholesterol', 'Total/HDL Ratio'],
    steps: [
      {
        title: 'Step 1: Check LDL (The primary risk driver)',
        description: 'LDL should ideally be under 100 mg/dL (or under 70 mg/dL for individuals with prior heart disease or diabetes). High LDL slowly creates blockages in blood vessels.'
      },
      {
        title: 'Step 2: Check HDL (Your natural protector)',
        description: 'HDL should be high — above 40 mg/dL in men and above 50 mg/dL in women. Exercise, olive oil, and nuts help raise HDL.'
      },
      {
        title: 'Step 3: Check Triglycerides (Dietary sugar & carbs fat)',
        description: 'Triglycerides should be below 150 mg/dL. High numbers (> 200 mg/dL) are strongly linked to refined sugars, alcohol, fried foods, and sedentary routines.'
      }
    ],
    commonMistakes: [
      'Not doing a proper 10-12 hour fast before the test — eating food before blood collection will artificially spike triglycerides.',
      'Only looking at Total Cholesterol and ignoring the vital balance between LDL and HDL.'
    ],
    doctorDiscussionTips: [
      '"What is my 10-year cardiovascular risk score based on these numbers?"',
      '"Can I manage this through diet and exercise for 3 months before starting statins?"'
    ],
    relatedTerms: ['ldl', 'hdl']
  },
  {
    id: 'diabetes-report',
    slug: 'diabetes-report',
    title: 'How to Read a Blood Sugar & HbA1c Diabetes Report',
    subtitle: 'Fasting Blood Sugar, Post-Prandial (PP), and 3-month Average HbA1c.',
    category: 'medical',
    readTime: '4 min read',
    summary: 'Diabetes tests track how your body manages glucose. HbA1c provides a reliable 90-day window without day-to-day spikes.',
    keyTests: ['Fasting Blood Glucose (FBS)', 'Post-Prandial Blood Glucose (PPBS)', 'HbA1c (Glycated Hemoglobin)', 'Estimated Average Glucose (eAG)'],
    steps: [
      {
        title: 'Step 1: Look at HbA1c for the big picture',
        description: 'Under 5.7% is Normal. 5.7%–6.4% is Prediabetes (the golden window to reverse it with lifestyle changes). 6.5% or above indicates Diabetes.'
      },
      {
        title: 'Step 2: Compare Fasting and Post-Meal Glucose',
        description: 'Fasting (after 8–10 hr overnight fast) should be 70–99 mg/dL. Post-prandial (measured exactly 2 hours after a meal) should stay under 140 mg/dL in non-diabetics.'
      }
    ],
    commonMistakes: [
      'Starving before the test to get an artificial "low" fasting result (HbA1c will still reveal your true 3-month average).',
      'Measuring post-prandial time from the end of the meal instead of the first bite.'
    ],
    doctorDiscussionTips: [
      '"Is my prediabetes reversible with dietary changes?"',
      '"What should be my target HbA1c range?"'
    ],
    relatedTerms: ['hba1c']
  }
];
