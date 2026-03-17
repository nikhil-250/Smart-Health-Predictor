import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { AuthService } from '../../core/services/auth.service';
import { FirestoreService } from '../../core/services/firestore.service';
import { PredictionEngineService } from '../../core/services/prediction-engine.service';
import {
  HealthBasicInfo,
  HealthVitals,
  HealthReport,
} from '../../core/models/health-report.model';
import { CheckupType } from '../../core/data/diseases-symptoms';

const HEART_RATE_OPTIONS = [
  { value: 'low', label: 'Low (<60 bpm)' },
  { value: 'normal', label: 'Normal (60-100 bpm)' },
  { value: 'high', label: 'High (>100 bpm)' },
];

const BP_SYSTOLIC_OPTIONS = [
  { value: 'low', label: 'Low (<90 mmHg)' },
  { value: 'normal', label: 'Normal (90-120 mmHg)' },
  { value: 'elevated', label: 'Elevated (120-139 mmHg)' },
  { value: 'high', label: 'High (≥140 mmHg)' },
];

@Component({
  selector: 'app-predict',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSliderModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
  ],
  templateUrl: './predict.component.html',
  styleUrl: './predict.component.scss',
})
export class PredictComponent {
  form: FormGroup;
  symptomCategories: { label: string; symptoms: string[] }[] = [];
  heartRateOptions = HEART_RATE_OPTIONS;
  bpOptions = BP_SYSTOLIC_OPTIONS;
  selectedSymptoms: string[] = [];
  checkupType: CheckupType = 'full_body';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private firestore: FirestoreService,
    private prediction: PredictionEngineService,
    private router: Router
  ) {
    this.symptomCategories = this.prediction.getSymptomCategories();
    this.form = this.fb.group({
      checkupType: ['full_body', Validators.required],
      age: [30, [Validators.required, Validators.min(1), Validators.max(120)]],
      gender: ['male', Validators.required],
      height: [170, [Validators.required, Validators.min(100), Validators.max(250)]],
      weight: [70, [Validators.required, Validators.min(20), Validators.max(300)]],
      bloodPressureSystolic: ['normal', Validators.required],
      bloodPressureDiastolic: [80, [Validators.min(40), Validators.max(120)]],
      heartRate: ['normal', Validators.required],
      pulseRate: ['normal', Validators.required],
      bloodSugar: [100, [Validators.min(50), Validators.max(400)]],
      cholesterol: [180, [Validators.min(100), Validators.max(400)]],
    });
  }

  toggleSymptom(s: string): void {
    const i = this.selectedSymptoms.indexOf(s);
    if (i === -1) this.selectedSymptoms.push(s);
    else this.selectedSymptoms.splice(i, 1);
  }

  isSymptomSelected(s: string): boolean {
    return this.selectedSymptoms.includes(s);
  }

  mapBpToNumber(value: string): number {
    const map: Record<string, number> = {
      low: 85,
      normal: 110,
      elevated: 130,
      high: 150,
    };
    return map[value] ?? 120;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.value;
    const basicInfo: HealthBasicInfo = {
      age: v.age,
      gender: v.gender,
      height: v.height,
      weight: v.weight,
    };
    const vitals: HealthVitals = {
      bloodPressureSystolic: this.mapBpToNumber(v.bloodPressureSystolic),
      bloodPressureDiastolic: v.bloodPressureDiastolic,
      heartRate: v.heartRate,
      pulseRate: v.pulseRate,
      bloodSugar: v.bloodSugar,
      cholesterol: v.cholesterol,
    };
    const checkupType: CheckupType = this.form.value.checkupType || 'full_body';
    const symptoms = checkupType === 'normal' ? [] : this.selectedSymptoms;
    const result = this.prediction.predict(basicInfo, vitals, symptoms, checkupType);
    const bmi = this.prediction.calculateBMI(basicInfo.height, basicInfo.weight);
    const wellnessScore = this.prediction.getWellnessScore(basicInfo, vitals, symptoms);

    const report: Omit<HealthReport, 'id' | 'createdAt'> = {
      userId: this.auth.user()?.uid ?? '',
      basicInfo,
      vitals,
      symptoms: checkupType === 'normal' ? [] : [...this.selectedSymptoms],
      prediction: result,
      bmi,
      wellnessScore,
    };

    this.loading = true;
    this.firestore
      .saveHealthReport(report)
      .then((id) => {
        this.router.navigate(['/result', id]);
      })
      .catch(() => (this.loading = false))
      .finally(() => (this.loading = false));
  }
}
