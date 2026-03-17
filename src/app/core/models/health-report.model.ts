export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface HealthVitals {
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
  heartRate?: string;
  pulseRate?: string;
  bloodSugar?: number;
  cholesterol?: number;
}

export interface HealthBasicInfo {
  age: number;
  gender: string;
  height: number;
  weight: number;
}

export interface PredictionResult {
  diseaseName: string;
  probability: number;
  riskLevel: RiskLevel;
  description: string;
  preventionTips: string[];
  recommendedDoctor: string;
  imageUrl?: string;
  /** For snackbar: critical/high = danger, medium = warning, low = success */
  severityMessage?: string;
}

export interface HealthReport {
  id?: string;
  userId: string;
  basicInfo: HealthBasicInfo;
  vitals: HealthVitals;
  symptoms: string[];
  prediction: PredictionResult;
  bmi?: number;
  wellnessScore?: number;
  createdAt: Date | any;
}
