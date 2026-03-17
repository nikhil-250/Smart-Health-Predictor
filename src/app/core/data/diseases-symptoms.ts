/**
 * Expanded disease & symptom dataset for risk assessment.
 * Covers cardiovascular, respiratory, metabolic, digestive, neurological,
 * musculoskeletal, skin, infectious, and general conditions.
 */

export type CheckupType = 'normal' | 'full_body';

export interface DiseaseInfo {
  id: string;
  name: string;
  category: string;
  description: string;
  prevention: string[];
  doctor: string;
  imageUrl: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  symptomKeys: string[];
  /** Vitals conditions: e.g. { bloodSugar: { min: 140 }, bloodPressureSystolic: { min: 140 } } */
  vitalsConditions?: Record<string, { min?: number; max?: number }>;
}

/** All symptoms grouped by category for Full Body checkup */
export const SYMPTOM_CATEGORIES: { label: string; symptoms: string[] }[] = [
  {
    label: 'General',
    symptoms: [
      'Fever', 'Fatigue', 'Weakness', 'Weight Loss', 'Weight Gain', 'Night Sweats',
      'Loss of Appetite', 'Dizziness', 'Swollen Lymph Nodes', 'Malaise',
      'Concentration difficulty', 'Sleep problems', 'Increased Thirst',
    ],
  },
  {
    label: 'Cardiovascular',
    symptoms: [
      'Chest Pain', 'Chest Tightness', 'Shortness of Breath', 'Palpitations',
      'Leg Swelling', 'Irregular Heartbeat', 'Fainting', 'Cold Extremities',
    ],
  },
  {
    label: 'Respiratory',
    symptoms: [
      'Cough', 'Cough with Blood', 'Wheezing', 'Runny Nose', 'Sore Throat',
      'Difficulty Breathing', 'Rapid Breathing', 'Chest Congestion',
    ],
  },
  {
    label: 'Digestive',
    symptoms: [
      'Nausea', 'Vomiting', 'Diarrhea', 'Constipation', 'Abdominal Pain',
      'Bloating', 'Heartburn', 'Blood in Stool', 'Difficulty Swallowing',
      'Loss of Appetite', 'Jaundice', 'Regurgitation',
    ],
  },
  {
    label: 'Neurological',
    symptoms: [
      'Headache', 'Migraine', 'Severe Headache', 'Numbness', 'Tingling', 'Vision Changes', 'Blurred Vision',
      'Confusion', 'Memory Loss', 'Seizures', 'Slurred Speech',
      'Balance Problems', 'Muscle Weakness',
    ],
  },
  {
    label: 'Musculoskeletal',
    symptoms: [
      'Joint Pain', 'Joint Swelling', 'Back Pain', 'Neck Pain', 'Muscle Pain',
      'Stiffness', 'Limited Mobility', 'Bone Pain', 'Body Aches',
    ],
  },
  {
    label: 'Skin & Allergic',
    symptoms: [
      'Rash', 'Itching', 'Hives', 'Skin Discoloration', 'Hair Loss',
      'Dry Skin', 'Swelling (Face/Throat)', 'Anaphylaxis',
    ],
  },
  {
    label: 'Urinary & Other',
    symptoms: [
      'Painful Urination', 'Frequent Urination', 'Blood in Urine',
      'Burning Urination', 'Pelvic Pain', 'Eye Redness', 'Ear Pain',
    ],
  },
];

export const ALL_SYMPTOMS = SYMPTOM_CATEGORIES.flatMap((c) => c.symptoms);

/** Disease database with descriptions and severity */
export const DISEASES_DB: DiseaseInfo[] = [
  // Critical – immediate attention
  {
    id: 'heart_attack',
    name: 'Heart Attack Risk',
    category: 'Cardiovascular',
    description: 'Chest pain with high BP or heart rate may indicate acute coronary risk. Seek emergency care if pain is severe or spreading.',
    prevention: ['Call emergency if severe chest pain', 'Aspirin if advised', 'CPR if unresponsive', 'Avoid exertion'],
    doctor: 'Emergency / Cardiologist',
    imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400',
    severity: 'critical',
    symptomKeys: ['Chest Pain', 'Chest Tightness', 'Shortness of Breath', 'Palpitations', 'Fainting'],
    vitalsConditions: { bloodPressureSystolic: { min: 140 } },
  },
  {
    id: 'stroke_risk',
    name: 'Stroke Risk',
    category: 'Neurological',
    description: 'Sudden weakness, slurred speech, or vision changes with high BP can indicate stroke risk. Time is critical.',
    prevention: ['Call emergency immediately', 'Note time of onset', 'Do not give food/drink', 'Keep person still'],
    doctor: 'Emergency / Neurologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'critical',
    symptomKeys: ['Slurred Speech', 'Numbness', 'Vision Changes', 'Confusion', 'Balance Problems', 'Severe Headache'],
    vitalsConditions: { bloodPressureSystolic: { min: 160 } },
  },
  {
    id: 'anaphylaxis',
    name: 'Severe Allergic Reaction',
    category: 'Skin & Allergic',
    description: 'Throat swelling, hives, and breathing difficulty can be life-threatening. Use epinephrine if available and call emergency.',
    prevention: ['Use EpiPen if prescribed', 'Call emergency', 'Lie flat with legs raised', 'Avoid known allergens'],
    doctor: 'Emergency / Allergist',
    imageUrl: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=400',
    severity: 'critical',
    symptomKeys: ['Swelling (Face/Throat)', 'Anaphylaxis', 'Hives', 'Difficulty Breathing', 'Wheezing'],
  },
  // High severity
  {
    id: 'diabetes',
    name: 'Diabetes Risk',
    category: 'Metabolic',
    description: 'Elevated blood sugar indicates possible diabetes or prediabetes. Early management helps prevent complications.',
    prevention: ['Balanced diet low in refined sugars', 'Exercise 150 min/week', 'Monitor blood sugar', 'Maintain healthy weight'],
    doctor: 'Endocrinologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'high',
    symptomKeys: ['Frequent Urination', 'Fatigue', 'Weight Loss', 'Increased Thirst', 'Vision Changes', 'Blurred Vision'],
    vitalsConditions: { bloodSugar: { min: 140 } },
  },
  {
    id: 'heart_disease',
    name: 'Heart Disease Risk',
    category: 'Cardiovascular',
    description: 'Chest discomfort with elevated BP or cholesterol increases cardiovascular risk. Regular check-ups are important.',
    prevention: ['Reduce sodium', 'Exercise regularly', 'Quit smoking', 'Manage stress', 'Regular check-ups'],
    doctor: 'Cardiologist',
    imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400',
    severity: 'high',
    symptomKeys: ['Chest Pain', 'Chest Tightness', 'Shortness of Breath', 'Palpitations', 'Leg Swelling'],
    vitalsConditions: { bloodPressureSystolic: { min: 130 }, cholesterol: { min: 200 } },
  },
  {
    id: 'hypertension',
    name: 'Hypertension',
    category: 'Cardiovascular',
    description: 'High blood pressure increases risk of heart attack and stroke. Lifestyle changes and medication can help.',
    prevention: ['Reduce salt', 'Exercise', 'Limit alcohol', 'Manage stress', 'Take prescribed medication'],
    doctor: 'Cardiologist / GP',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400',
    severity: 'high',
    symptomKeys: ['Headache', 'Dizziness', 'Shortness of Breath'],
    vitalsConditions: { bloodPressureSystolic: { min: 140 } },
  },
  {
    id: 'copd_asthma',
    name: 'COPD / Asthma Risk',
    category: 'Respiratory',
    description: 'Persistent cough, wheezing, and shortness of breath may indicate chronic respiratory condition.',
    prevention: ['Avoid smoke and pollutants', 'Use inhaler as prescribed', 'Get flu vaccine', 'Pulmonary rehab if advised'],
    doctor: 'Pulmonologist',
    imageUrl: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=400',
    severity: 'high',
    symptomKeys: ['Cough', 'Wheezing', 'Shortness of Breath', 'Difficulty Breathing', 'Chest Tightness'],
  },
  {
    id: 'kidney_disease',
    name: 'Kidney Disease Risk',
    category: 'Urinary & Other',
    description: 'Changes in urination, swelling, and fatigue with high BP or diabetes can suggest kidney involvement.',
    prevention: ['Control BP and blood sugar', 'Reduce salt', 'Stay hydrated', 'Avoid NSAIDs excess'],
    doctor: 'Nephrologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'high',
    symptomKeys: ['Frequent Urination', 'Swelling', 'Fatigue', 'Blood in Urine', 'Painful Urination'],
    vitalsConditions: { bloodPressureSystolic: { min: 130 }, bloodSugar: { min: 126 } },
  },
  // Medium severity – many conditions
  {
    id: 'flu_respiratory',
    name: 'Flu / Respiratory Infection',
    category: 'Respiratory',
    description: 'Fever, cough, and fatigue often indicate viral respiratory infection. Rest and hydration help.',
    prevention: ['Annual flu vaccine', 'Hand hygiene', 'Avoid sick contacts', 'Stay home when ill'],
    doctor: 'General Practitioner',
    imageUrl: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=400',
    severity: 'medium',
    symptomKeys: ['Fever', 'Cough', 'Fatigue', 'Sore Throat', 'Runny Nose', 'Body Aches'],
  },
  {
    id: 'migraine',
    name: 'Migraine',
    category: 'Neurological',
    description: 'Recurrent headaches with nausea or vision changes may be migraine. Triggers and medication can help.',
    prevention: ['Identify triggers', 'Regular sleep', 'Stay hydrated', 'Reduce stress'],
    doctor: 'Neurologist / GP',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Headache', 'Migraine', 'Nausea', 'Vision Changes'],
  },
  {
    id: 'anemia',
    name: 'Anemia',
    category: 'General',
    description: 'Fatigue, weakness, and dizziness can indicate low hemoglobin. Diet and supplements may help.',
    prevention: ['Iron-rich diet', 'Vitamin B12 if deficient', 'Treat underlying cause'],
    doctor: 'General Practitioner / Hematologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Fatigue', 'Weakness', 'Dizziness', 'Shortness of Breath'],
  },
  {
    id: 'gerd',
    name: 'GERD / Acid Reflux',
    category: 'Digestive',
    description: 'Heartburn, regurgitation, and chest discomfort may indicate gastroesophageal reflux.',
    prevention: ['Smaller meals', 'Avoid lying down after eating', 'Reduce fatty foods', 'Elevate head of bed'],
    doctor: 'Gastroenterologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Heartburn', 'Chest Pain', 'Difficulty Swallowing', 'Cough'],
  },
  {
    id: 'arthritis',
    name: 'Arthritis / Joint Disorder',
    category: 'Musculoskeletal',
    description: 'Joint pain, swelling, and stiffness can indicate osteoarthritis or inflammatory arthritis.',
    prevention: ['Stay active', 'Healthy weight', 'Protect joints', 'Anti-inflammatory diet'],
    doctor: 'Rheumatologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Joint Pain', 'Joint Swelling', 'Stiffness', 'Limited Mobility', 'Back Pain'],
  },
  {
    id: 'thyroid',
    name: 'Thyroid Disorder',
    category: 'Metabolic',
    description: 'Weight changes, fatigue, and palpitations can suggest thyroid dysfunction.',
    prevention: ['Thyroid function tests', 'Medication if prescribed', 'Regular follow-up'],
    doctor: 'Endocrinologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Weight Gain', 'Weight Loss', 'Fatigue', 'Palpitations', 'Hair Loss'],
  },
  {
    id: 'anxiety_depression',
    name: 'Anxiety / Mood Disorder',
    category: 'Neurological',
    description: 'Persistent worry, fatigue, and physical symptoms may indicate anxiety or depression.',
    prevention: ['Sleep hygiene', 'Exercise', 'Limit caffeine', 'Therapy or counseling'],
    doctor: 'Psychiatrist / Psychologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Fatigue', 'Palpitations', 'Dizziness', 'Difficulty Breathing', 'Chest Tightness', 'Malaise'],
  },
  {
    id: 'skin_infection',
    name: 'Skin / Allergic Condition',
    category: 'Skin & Allergic',
    description: 'Rash, itching, or hives may indicate allergy, infection, or dermatological condition.',
    prevention: ['Avoid known allergens', 'Moisturize', 'Sun protection', 'See dermatologist if persistent'],
    doctor: 'Dermatologist / Allergist',
    imageUrl: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=400',
    severity: 'medium',
    symptomKeys: ['Rash', 'Itching', 'Hives', 'Skin Discoloration', 'Dry Skin'],
  },
  {
    id: 'uti',
    name: 'Urinary Tract Infection',
    category: 'Urinary & Other',
    description: 'Painful or frequent urination with or without fever may indicate UTI.',
    prevention: ['Stay hydrated', 'Hygiene', 'Urinate after intercourse', 'Cranberry if advised'],
    doctor: 'General Practitioner',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Painful Urination', 'Frequent Urination', 'Blood in Urine', 'Pelvic Pain', 'Fever'],
  },
  {
    id: 'liver_concern',
    name: 'Liver / Digestive Concern',
    category: 'Digestive',
    description: 'Jaundice, abdominal pain, or fatigue with risk factors may need liver assessment.',
    prevention: ['Limit alcohol', 'Healthy diet', 'Vaccinate for hepatitis', 'Avoid unnecessary medications'],
    doctor: 'Gastroenterologist / Hepatologist',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Jaundice', 'Abdominal Pain', 'Fatigue', 'Nausea', 'Loss of Appetite'],
  },
  {
    id: 'chronic_fatigue',
    name: 'Chronic Fatigue / General',
    category: 'General',
    description: 'Persistent fatigue with multiple symptoms may need screening for underlying conditions.',
    prevention: ['Sleep routine', 'Paced activity', 'Stress management', 'Rule out anemia and thyroid'],
    doctor: 'General Practitioner',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'medium',
    symptomKeys: ['Fatigue', 'Weakness', 'Malaise', 'Sleep problems'],
  },
  // Low / general
  {
    id: 'general_monitoring',
    name: 'General Health Monitoring',
    category: 'General',
    description: 'Some symptoms or vitals suggest routine monitoring. A check-up can provide peace of mind.',
    prevention: ['Regular sleep', 'Balanced diet', 'Moderate exercise', 'Annual check-up'],
    doctor: 'General Practitioner',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400',
    severity: 'low',
    symptomKeys: ['Fatigue', 'Malaise', 'Dizziness', 'Mild symptoms'],
  },
  {
    id: 'healthy',
    name: 'Healthy Range',
    category: 'General',
    description: 'Your vitals appear within normal range. Continue healthy habits.',
    prevention: ['Maintain exercise', 'Balanced diet', 'Adequate sleep', 'Regular check-ups'],
    doctor: 'General Practitioner',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400',
    severity: 'low',
    symptomKeys: [],
  },
];
