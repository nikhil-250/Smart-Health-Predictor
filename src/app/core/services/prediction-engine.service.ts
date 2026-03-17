import { Injectable } from '@angular/core';
import {
  HealthVitals,
  HealthBasicInfo,
  PredictionResult,
  RiskLevel,
} from '../models/health-report.model';
import {
  DISEASES_DB,
  DiseaseInfo,
  CheckupType,
  ALL_SYMPTOMS,
  SYMPTOM_CATEGORIES,
} from '../data/diseases-symptoms';

const BP_MAP: Record<string, number> = { low: 85, normal: 110, elevated: 130, high: 150 };

@Injectable({ providedIn: 'root' })
export class PredictionEngineService {
  predict(
    basicInfo: HealthBasicInfo,
    vitals: HealthVitals,
    symptoms: string[],
    checkupType: CheckupType = 'full_body'
  ): PredictionResult {
    const bmi = this.calculateBMI(basicInfo.height, basicInfo.weight);
    const bpRaw = vitals.bloodPressureSystolic;
const bpNum = typeof bpRaw === 'number' ? bpRaw : (typeof bpRaw === 'string' ? BP_MAP[bpRaw] ?? 120 : 120);
    const sugar = vitals.bloodSugar ?? 0;
    const cholesterol = vitals.cholesterol ?? 0;
    const heartHigh = vitals.heartRate === 'high' || vitals.pulseRate === 'high';

    const vitalsContext = {
      bloodPressureSystolic: bpNum,
      bloodSugar: sugar,
      cholesterol,
      heartRateHigh: heartHigh,
    };

    let best: { disease: DiseaseInfo; score: number } | null = null;

    for (const disease of DISEASES_DB) {
      if (disease.id === 'healthy') continue;

      let score = 0;

      // Symptom match
      const matchedSymptoms = disease.symptomKeys.filter((s) => symptoms.includes(s));
      score += matchedSymptoms.length * 12;

      // Vitals
      if (disease.vitalsConditions) {
        for (const [key, cond] of Object.entries(disease.vitalsConditions)) {
          const val = key === 'bloodPressureSystolic' ? vitalsContext.bloodPressureSystolic
            : key === 'bloodSugar' ? vitalsContext.bloodSugar
            : key === 'cholesterol' ? vitalsContext.cholesterol
            : null;
          if (val == null) continue;
          if (cond.min != null && val >= cond.min) score += 18;
          if (cond.max != null && val <= cond.max) score += 10;
        }
      }

      // Critical conditions: chest pain + high BP/heart
      if (disease.id === 'heart_attack' && symptoms.includes('Chest Pain') && (vitalsContext.bloodPressureSystolic >= 140 || vitalsContext.heartRateHigh)) {
        score += 40;
      }
      if (disease.id === 'stroke_risk' && (symptoms.includes('Slurred Speech') || symptoms.includes('Numbness')) && vitalsContext.bloodPressureSystolic >= 150) {
        score += 35;
      }
      if (disease.id === 'anaphylaxis' && (symptoms.includes('Swelling (Face/Throat)') || symptoms.includes('Anaphylaxis'))) {
        score += 50;
      }

      // Diabetes
      if (disease.id === 'diabetes' && sugar > 140) score += 25;
      if (disease.id === 'hypertension' && vitalsContext.bloodPressureSystolic >= 140) score += 20;

      if (score > 0 && (!best || score > best.score)) {
        best = { disease, score };
      }
    }

    if (!best || best.score < 8) {
      const healthy = DISEASES_DB.find((d) => d.id === 'healthy')!;
      return {
        diseaseName: healthy.name,
        probability: 0,
        riskLevel: 'low',
        description: healthy.description,
        preventionTips: healthy.prevention,
        recommendedDoctor: healthy.doctor,
        imageUrl: healthy.imageUrl,
        severityMessage: 'Your vitals are within normal range.',
      };
    }

    const d = best.disease;
    const probability = Math.min(95, Math.round(20 + best.score * 1.2));
    const riskLevel: RiskLevel = d.severity === 'critical' ? 'critical'
      : d.severity === 'high' ? 'high'
      : d.severity === 'medium' ? 'medium'
      : 'low';

    let severityMessage: string;
    if (riskLevel === 'critical') {
      severityMessage = '⚠ Severe risk detected. Please seek emergency or doctor immediately.';
    } else if (riskLevel === 'high') {
      severityMessage = 'High probability of ' + d.name + '. Consult a doctor soon.';
    } else if (riskLevel === 'medium') {
      severityMessage = 'Moderate risk. Consider a check-up when possible.';
    } else {
      severityMessage = 'Low risk. Keep up healthy habits.';
    }

    return {
      diseaseName: d.name,
      probability,
      riskLevel,
      description: d.description,
      preventionTips: d.prevention,
      recommendedDoctor: d.doctor,
      imageUrl: d.imageUrl,
      severityMessage,
    };
  }

  calculateBMI(heightCm: number, weightKg: number): number {
    const heightM = heightCm / 100;
    return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
  }

  getWellnessScore(
    basicInfo: HealthBasicInfo,
    vitals: HealthVitals,
    symptoms: string[]
  ): number {
    let score = 100;
    const bmi = this.calculateBMI(basicInfo.height, basicInfo.weight);
    if (bmi < 18.5 || bmi > 25) score -= 10;
    if (bmi > 30) score -= 15;
    if ((vitals.bloodSugar ?? 0) > 140) score -= 20;
    const bp = typeof vitals.bloodPressureSystolic === 'number' ? vitals.bloodPressureSystolic : 120;
    if (bp >= 140) score -= 15;
    if ((vitals.cholesterol ?? 0) > 200) score -= 10;
    score -= symptoms.length * 2;
    return Math.max(0, Math.min(100, score));
  }

  getSymptomCategories() {
    return SYMPTOM_CATEGORIES;
  }

  getAllSymptoms(): string[] {
    return [...ALL_SYMPTOMS];
  }
}
