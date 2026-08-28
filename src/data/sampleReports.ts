import { ReportAnalysis } from '../types';

export const SAMPLE_REPORTS: Record<string, ReportAnalysis> = {
  cbc: {
    id: 'sample-cbc-001',
    title: 'Complete Blood Count (CBC) with Differential',
    documentType: 'CBC / Hemogram Report',
    category: 'medical',
    dateOfReport: '2026-08-20',
    patientOrSubjectName: 'Anil Kumar (Age 34 / Male)',
    originalText: `METROPOLIS DIAGNOSTICS & RESEARCH LAB
PATIENT NAME: Anil Kumar | AGE/SEX: 34 Y / Male
REF BY: Dr. S. Mukherjee, MD | DATE: 20-Aug-2026

COMPLETE BLOOD COUNT (AUTOMATED CELL COUNTER):
-------------------------------------------------------------
TEST NAME              RESULT    UNIT       REFERENCE INTERVAL
-------------------------------------------------------------
Hemoglobin (Hb)        11.2 (L)  g/dL       13.0 - 17.0
Total Leukocyte (WBC)  8,400     /cumm      4,000 - 11,000
Platelet Count         2,20,000  /cumm      1,50,000 - 4,50,000
RBC Count              4.10 (L)  mil/cumm   4.50 - 5.50
Packed Cell Volume     34.2 (L)  %          40.0 - 50.0
MCV                    78.0 (L)  fL         80.0 - 100.0
MCH                    25.5 (L)  pg         27.0 - 32.0
MCHC                   32.5      g/dL       31.5 - 34.5
RDW-CV                 15.8 (H)  %          11.5 - 14.5

DIFFERENTIAL LEUKOCYTE COUNT (DLC):
Neutrophils: 64% (40-75) | Lymphocytes: 28% (20-45)
Eosinophils: 04% (01-06) | Monocytes: 04% (02-10)
Basophils: 00% (00-01)
-------------------------------------------------------------
IMPRESSION: Microcytic Hypochromic Red Cell Picture with Mild Anemia.`,
    summary: 'Your blood report shows mild anemia with low Hemoglobin (11.2 g/dL) and smaller-than-usual red blood cells (low MCV 78 fL), which is very typical of mild iron deficiency. Your infection-fighting White Blood Cells (8,400) and blood-clotting Platelets (2,20,000) are healthy and completely within normal range.',
    importantFindings: [
      'Hemoglobin is 11.2 g/dL (Slightly low, ideal is 13.0–17.0 g/dL for adult men).',
      'Low MCV (78.0 fL) indicates microcytic red blood cells, commonly related to dietary iron deficiency.',
      'Normal Total WBC count (8,400 /cumm) indicates no acute bacterial or viral infection.',
      'Healthy Platelet count (2.2 Lakhs) means normal blood clotting ability.'
    ],
    withinRangeCount: 7,
    attentionCount: 3,
    results: [
      {
        test: 'Hemoglobin (Hb)',
        value: '11.2',
        unit: 'g/dL',
        referenceRange: '13.0 - 17.0',
        status: 'attention',
        simpleExplanation: 'Oxygen-carrying protein in your blood. It is mildly low, which may cause mild tiredness.',
        sourceText: 'Hemoglobin (Hb) 11.2 (L) g/dL 13.0 - 17.0',
        clinicalSignificance: 'Mild microcytic anemia. Dietary iron or supplement check suggested.'
      },
      {
        test: 'Total Leukocyte Count (WBC)',
        value: '8,400',
        unit: '/cumm',
        referenceRange: '4,000 - 11,000',
        status: 'normal',
        simpleExplanation: 'Immune defense cells. Fully normal, showing no active acute infection.',
        sourceText: 'Total Leukocyte (WBC) 8,400 /cumm 4,000 - 11,000'
      },
      {
        test: 'Platelet Count',
        value: '2,20,000',
        unit: '/cumm',
        referenceRange: '1,50,000 - 4,50,000',
        status: 'normal',
        simpleExplanation: 'Blood clotting cells that prevent excessive bleeding. Perfectly normal.',
        sourceText: 'Platelet Count 2,20,000 /cumm 1,50,000 - 4,50,000'
      },
      {
        test: 'RBC Count',
        value: '4.10',
        unit: 'mil/cumm',
        referenceRange: '4.50 - 5.50',
        status: 'attention',
        simpleExplanation: 'Total red blood cells. Slightly low, aligning with the mild anemia.',
        sourceText: 'RBC Count 4.10 (L) mil/cumm 4.50 - 5.50'
      },
      {
        test: 'MCV (Mean Corpuscular Volume)',
        value: '78.0',
        unit: 'fL',
        referenceRange: '80.0 - 100.0',
        status: 'attention',
        simpleExplanation: 'Average size of red blood cells. Slightly small (Microcytosis), typical in iron deficiency.',
        sourceText: 'MCV 78.0 (L) fL 80.0 - 100.0'
      },
      {
        test: 'Neutrophils',
        value: '64',
        unit: '%',
        referenceRange: '40 - 75',
        status: 'normal',
        simpleExplanation: 'Primary white blood cells that fight bacterial infections. Completely normal.',
        sourceText: 'Neutrophils: 64% (40-75)'
      },
      {
        test: 'Lymphocytes',
        value: '28',
        unit: '%',
        referenceRange: '20 - 45',
        status: 'normal',
        simpleExplanation: 'White blood cells that handle viral infections and immune memory. Completely normal.',
        sourceText: 'Lymphocytes: 28% (20-45)'
      }
    ],
    medicalTerms: [
      {
        term: 'Microcytic Hypochromic',
        simpleMeaning: 'Red blood cells that are smaller in size and paler in color than usual, almost always due to low iron stores.',
        importance: 'Key clue for your doctor to evaluate dietary iron or serum ferritin.'
      },
      {
        term: 'RDW-CV',
        simpleMeaning: 'Red Cell Distribution Width — measures the size variation among red blood cells.',
        importance: 'Slightly high variation confirms ongoing red blood cell recovery or mixed cell sizes.'
      }
    ],
    doctorQuestions: [
      'Should I do a Serum Ferritin / Iron Profile test to confirm if this is iron deficiency anemia?',
      'Would you recommend an iron supplement or specific dietary changes (spinach, lentils, beets, vitamin C)?',
      'When should I repeat this CBC test to verify my hemoglobin recovery?'
    ],
    disclaimer: 'DocoVerse provides educational explanations. Please consult a registered medical practitioner before starting iron supplements or medications.',
    createdAt: Date.now()
  },
  lft: {
    id: 'sample-lft-002',
    title: 'Liver Function Test (LFT) & Hepatic Profile',
    documentType: 'Liver Function Test (LFT)',
    category: 'medical',
    dateOfReport: '2026-08-18',
    patientOrSubjectName: 'Pooja Sharma (Age 42 / Female)',
    originalText: `CAREMAX PATHOLOGY LABS
PATIENT: Pooja Sharma | AGE: 42 Y / F | DATE: 18-Aug-2026
TEST: LIVER FUNCTION TEST (SERUM)

TEST NAME                    RESULT   UNIT    REFERENCE RANGE
-------------------------------------------------------------
Total Bilirubin              0.8      mg/dL   0.2 - 1.2
Direct Bilirubin (Conjugated)0.2      mg/dL   0.0 - 0.3
Indirect Bilirubin           0.6      mg/dL   0.2 - 0.9
SGPT / ALT                   68 (H)   U/L     7.0 - 45.0
SGOT / AST                   52 (H)   U/L     8.0 - 40.0
Alkaline Phosphatase (ALP)   92       U/L     40 - 130
Total Protein                7.4      g/dL    6.4 - 8.3
Serum Albumin                4.2      g/dL    3.5 - 5.0
Serum Globulin               3.2      g/dL    2.3 - 3.5
A/G Ratio                    1.31             1.10 - 2.20
-------------------------------------------------------------
SUMMARY: Mild Transaminitis (ALT > AST). Normal Bilirubin and Albumin.`,
    summary: 'Your liver function report indicates mild liver enzyme elevation (SGPT/ALT 68 U/L and SGOT/AST 52 U/L), often associated with mild fatty liver, metabolic factors, or recent medication. Crucially, your Bilirubin (0.8 mg/dL) and Albumin protein production (4.2 g/dL) are completely normal, meaning overall liver function and bile drainage remain healthy.',
    importantFindings: [
      'SGPT (ALT) is 68 U/L (Mildly elevated above the 45 U/L reference threshold).',
      'SGOT (AST) is 52 U/L (Mildly elevated above the 40 U/L threshold).',
      'Bilirubin levels (Total: 0.8 mg/dL) are completely normal, showing no signs of jaundice.',
      'Albumin and Total Protein are within normal limits, reflecting intact liver synthesis capability.'
    ],
    withinRangeCount: 6,
    attentionCount: 2,
    results: [
      {
        test: 'SGPT / ALT',
        value: '68',
        unit: 'U/L',
        referenceRange: '7.0 - 45.0',
        status: 'attention',
        simpleExplanation: 'An enzyme inside liver cells. Mildly elevated, which commonly indicates mild liver cell irritation or fatty liver.',
        sourceText: 'SGPT / ALT 68 (H) U/L 7.0 - 45.0'
      },
      {
        test: 'SGOT / AST',
        value: '52',
        unit: 'U/L',
        referenceRange: '8.0 - 40.0',
        status: 'attention',
        simpleExplanation: 'Enzyme found in liver and muscle cells. Mildly elevated in parallel with SGPT.',
        sourceText: 'SGOT / AST 52 (H) U/L 8.0 - 40.0'
      },
      {
        test: 'Total Bilirubin',
        value: '0.8',
        unit: 'mg/dL',
        referenceRange: '0.2 - 1.2',
        status: 'normal',
        simpleExplanation: 'Yellow pigment processed by the liver. Normal, meaning no jaundice or bile flow issues.',
        sourceText: 'Total Bilirubin 0.8 mg/dL 0.2 - 1.2'
      },
      {
        test: 'Serum Albumin',
        value: '4.2',
        unit: 'g/dL',
        referenceRange: '3.5 - 5.0',
        status: 'normal',
        simpleExplanation: 'Key blood protein manufactured by the liver. Healthy level showing strong liver capacity.',
        sourceText: 'Serum Albumin 4.2 g/dL 3.5 - 5.0'
      },
      {
        test: 'Alkaline Phosphatase (ALP)',
        value: '92',
        unit: 'U/L',
        referenceRange: '40 - 130',
        status: 'normal',
        simpleExplanation: 'Enzyme related to bile ducts and bone turnover. Completely normal.',
        sourceText: 'Alkaline Phosphatase (ALP) 92 U/L 40 - 130'
      }
    ],
    medicalTerms: [
      {
        term: 'Transaminitis',
        simpleMeaning: 'A temporary or mild rise in liver enzymes (ALT and AST) into the blood.',
        importance: 'Usually reversible with exercise, dietary adjustment, and avoiding alcohol or unnecessary pills.'
      },
      {
        term: 'A/G Ratio',
        simpleMeaning: 'Ratio of Albumin to Globulin proteins in blood.',
        importance: 'Normal ratio confirms balanced immune and liver protein status.'
      }
    ],
    doctorQuestions: [
      'Could this mild enzyme rise be due to Grade-1 fatty liver or a recent medication?',
      'Do you suggest an abdominal ultrasound or repeating this test in 6 to 8 weeks?',
      'What dietary or weight adjustments should I make?'
    ],
    disclaimer: 'DocoVerse provides educational explanations. Never stop prescribed medications without discussing with your doctor.',
    createdAt: Date.now()
  },
  lipid: {
    id: 'sample-lipid-003',
    title: 'Lipid Profile (Cholesterol & Cardiac Risk Panel)',
    documentType: 'Lipid Profile',
    category: 'medical',
    dateOfReport: '2026-08-15',
    patientOrSubjectName: 'Vikram Singh (Age 49 / Male)',
    originalText: `APEX HEART & HEALTH INSTITUTE
PATIENT: Vikram Singh | AGE: 49 Y / M | SAMPLE: 12 Hr Fasting
TEST: LIPID PROFILE (CARDIOVASCULAR RISK)

PARAMETER                   VALUE    UNIT    DESIRABLE RANGE
-------------------------------------------------------------
Total Cholesterol           224 (H)  mg/dL   < 200 (Desirable)
Triglycerides               210 (H)  mg/dL   < 150 (Normal)
HDL Cholesterol (Good)      38 (L)   mg/dL   > 40 (Normal)
LDL Cholesterol (Bad)       144 (H)  mg/dL   < 100 (Optimal)
VLDL Cholesterol            42 (H)   mg/dL   < 30
Total / HDL Ratio           5.89 (H)         < 4.5
-------------------------------------------------------------
RISK STRATIFICATION: Borderline High Cardiovascular Risk. Dyslipidemia.`,
    summary: 'Your lipid report shows elevated bad cholesterol (LDL 144 mg/dL) and triglycerides (210 mg/dL), alongside low protective good cholesterol (HDL 38 mg/dL). This pattern (Dyslipidemia) points to increased long-term cardiovascular strain and is strongly responsive to aerobic exercise, reduction of refined carbohydrates/oils, and medical guidance.',
    importantFindings: [
      'LDL ("Bad" Cholesterol) is 144 mg/dL (Above the recommended optimal < 100 mg/dL).',
      'Triglycerides are 210 mg/dL (Elevated, ideal is < 150 mg/dL).',
      'HDL ("Good" Cholesterol) is 38 mg/dL (Below the desired protective level of > 40 mg/dL).',
      'Cholesterol/HDL ratio is 5.89 (Higher ratio signals elevated cardiac risk).'
    ],
    withinRangeCount: 0,
    attentionCount: 5,
    results: [
      {
        test: 'LDL Cholesterol (Bad)',
        value: '144',
        unit: 'mg/dL',
        referenceRange: '< 100',
        status: 'warning',
        simpleExplanation: 'Deposits plaque inside blood vessels. High level requires active diet/lifestyle or statin consultation.',
        sourceText: 'LDL Cholesterol (Bad) 144 (H) mg/dL < 100 (Optimal)'
      },
      {
        test: 'Triglycerides',
        value: '210',
        unit: 'mg/dL',
        referenceRange: '< 150',
        status: 'attention',
        simpleExplanation: 'Fat from excess dietary carbohydrates, sugar, and oils. Elevated.',
        sourceText: 'Triglycerides 210 (H) mg/dL < 150 (Normal)'
      },
      {
        test: 'HDL Cholesterol (Good)',
        value: '38',
        unit: 'mg/dL',
        referenceRange: '> 40',
        status: 'attention',
        simpleExplanation: 'Flushes out bad cholesterol. Mildly low; daily walking and healthy fats help raise it.',
        sourceText: 'HDL Cholesterol (Good) 38 (L) mg/dL > 40 (Normal)'
      },
      {
        test: 'Total Cholesterol',
        value: '224',
        unit: 'mg/dL',
        referenceRange: '< 200',
        status: 'attention',
        simpleExplanation: 'Sum total of all cholesterol types. Borderline elevated.',
        sourceText: 'Total Cholesterol 224 (H) mg/dL < 200 (Desirable)'
      }
    ],
    medicalTerms: [
      {
        term: 'Dyslipidemia',
        simpleMeaning: 'An imbalance in blood fats (high LDL/Triglycerides or low HDL).',
        importance: 'Primary risk factor for coronary heart disease; treatable through lifestyle and medication.'
      },
      {
        term: 'Atherosclerosis',
        simpleMeaning: 'Gradual buildup of fat and cholesterol plaques in the inner lining of arteries.',
        importance: 'Preventable by keeping LDL and blood pressure in safe ranges.'
      }
    ],
    doctorQuestions: [
      'What is my overall cardiovascular risk score based on my age and blood pressure?',
      'Can I try a 3-month focused diet and cardio exercise regimen before starting medication?',
      'Should I undergo a baseline ECG or Coronary Calcium score?'
    ],
    disclaimer: 'DocoVerse provides educational explanations. Cardiovascular health requires comprehensive physician evaluation.',
    createdAt: Date.now()
  },
  kft: {
    id: 'sample-kft-004',
    title: 'Kidney Function Test (KFT / RFT) & Renal Profile',
    documentType: 'Kidney Function Test (KFT)',
    category: 'medical',
    dateOfReport: '2026-08-22',
    patientOrSubjectName: 'Ramesh Patel (Age 54 / Male)',
    originalText: `APEX DIAGNOSTIC PATHOLOGY
PATIENT: Ramesh Patel | AGE: 54 Y / M | DATE: 22-Aug-2026
TEST: RENAL / KIDNEY FUNCTION TEST (SERUM)

TEST NAME                    RESULT   UNIT    REFERENCE INTERVAL
-------------------------------------------------------------
Serum Creatinine             1.6 (H)  mg/dL   0.7 - 1.3
Blood Urea Nitrogen (BUN)    28 (H)   mg/dL   7 - 20
Serum Urea                   60 (H)   mg/dL   15 - 45
Serum Uric Acid              7.8 (H)  mg/dL   3.5 - 7.2
eGFR (CKD-EPI)               48 (L)   mL/min  > 90 (Normal)
Sodium (Na+)                 138      mmol/L  135 - 145
Potassium (K+)               4.4      mmol/L  3.5 - 5.1
Chloride (Cl-)               101      mmol/L  96 - 106
-------------------------------------------------------------
IMPRESSION: Mildly reduced kidney filtration rate (Elevated Creatinine/BUN). Electrolytes normal.`,
    summary: 'Your kidney function report shows mild elevation in waste filtration markers (Creatinine 1.6 mg/dL, BUN 28 mg/dL, and Uric Acid 7.8 mg/dL), leading to an estimated glomerular filtration rate (eGFR) of 48 mL/min. Importantly, your essential body electrolytes (Sodium 138, Potassium 4.4, Chloride 101) are in perfect balance.',
    importantFindings: [
      'Serum Creatinine is 1.6 mg/dL (Above normal 0.7–1.3 mg/dL range, indicating kidneys are filtering waste slower than ideal).',
      'Blood Urea Nitrogen (BUN) is 28 mg/dL (Elevated alongside creatinine).',
      'Serum Uric Acid is 7.8 mg/dL (Slightly high, keep well hydrated to prevent joint discomfort or stones).',
      'Electrolytes (Sodium, Potassium, Chloride) are fully normal and stable.'
    ],
    withinRangeCount: 3,
    attentionCount: 4,
    results: [
      {
        test: 'Serum Creatinine',
        value: '1.6',
        unit: 'mg/dL',
        referenceRange: '0.7 - 1.3',
        status: 'attention',
        simpleExplanation: 'Waste product from muscle metabolism filtered by kidneys. Mildly elevated.',
        sourceText: 'Serum Creatinine 1.6 (H) mg/dL 0.7 - 1.3'
      },
      {
        test: 'Blood Urea Nitrogen (BUN)',
        value: '28',
        unit: 'mg/dL',
        referenceRange: '7 - 20',
        status: 'attention',
        simpleExplanation: 'Waste from dietary protein breakdown. Elevated alongside creatinine.',
        sourceText: 'Blood Urea Nitrogen (BUN) 28 (H) mg/dL 7 - 20'
      },
      {
        test: 'Serum Uric Acid',
        value: '7.8',
        unit: 'mg/dL',
        referenceRange: '3.5 - 7.2',
        status: 'attention',
        simpleExplanation: 'Byproduct of purines from food. High levels can crystallize in joints or kidneys.',
        sourceText: 'Serum Uric Acid 7.8 (H) mg/dL 3.5 - 7.2'
      },
      {
        test: 'Sodium (Na+)',
        value: '138',
        unit: 'mmol/L',
        referenceRange: '135 - 145',
        status: 'normal',
        simpleExplanation: 'Major electrolyte controlling fluid balance and nerve signals. Completely normal.',
        sourceText: 'Sodium (Na+) 138 mmol/L 135 - 145'
      },
      {
        test: 'Potassium (K+)',
        value: '4.4',
        unit: 'mmol/L',
        referenceRange: '3.5 - 5.1',
        status: 'normal',
        simpleExplanation: 'Crucial electrolyte for heart rhythm and muscle contraction. Perfectly safe.',
        sourceText: 'Potassium (K+) 4.4 mmol/L 3.5 - 5.1'
      }
    ],
    medicalTerms: [
      {
        term: 'eGFR (Estimated Glomerular Filtration Rate)',
        simpleMeaning: 'A calculated score showing how many milliliters of blood your kidneys clean per minute.',
        importance: 'Key benchmark for nephrologists to monitor kidney health over time.'
      },
      {
        term: 'Electrolyte Homeostasis',
        simpleMeaning: 'The healthy balance of salts like Sodium and Potassium in your blood.',
        importance: 'Confirms that kidneys are effectively regulating critical cardiac salts.'
      }
    ],
    doctorQuestions: [
      'Could this creatinine level be influenced by mild dehydration, blood pressure medication, or diet?',
      'Do you recommend an ultrasound of the kidneys (KUB) or a urine routine & microalbumin test?',
      'What hydration and dietary protein modifications should I follow?'
    ],
    disclaimer: 'DocoVerse provides educational explanations. Always consult a nephrologist or physician for clinical management.',
    createdAt: Date.now()
  }
};
