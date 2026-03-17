import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FirestoreService } from '../../core/services/firestore.service';
import { SnackbarService } from '../../core/services/snackbar.service';
import { HealthReportPdfService } from '../../core/services/health-report-pdf.service';
import { AuthService } from '../../core/services/auth.service';
import { HealthReport } from '../../core/models/health-report.model';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
  ],
  templateUrl: './result.component.html',
  styleUrl: './result.component.scss',
})
export class ResultComponent implements OnInit {
  report: HealthReport | null = null;
  loading = true;
  notFound = false;
  snackbarShown = false;

  constructor(
    private route: ActivatedRoute,
    private firestore: FirestoreService,
    private snackbar: SnackbarService,
    private healthReportPdf: HealthReportPdfService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.notFound = true;
      this.loading = false;
      return;
    }
    this.firestore.getReportById(id).then((r) => {
      this.report = r;
      this.notFound = !r;
      this.loading = false;
      if (r?.prediction && !this.snackbarShown) {
        this.snackbarShown = true;
        const msg = r.prediction.severityMessage || this.getRiskMessage(r.prediction.riskLevel || 'low');
        const level = r.prediction.riskLevel || 'low';
        if (level === 'critical' || level === 'high') {
          this.snackbar.danger(msg, 8000);
        } else if (level === 'medium') {
          this.snackbar.warning(msg);
        } else {
          this.snackbar.success(msg);
        }
      }
    });
  }

  getRiskClass(level: string): string {
    if (level === 'critical') return 'risk-critical';
    if (level === 'high') return 'risk-high';
    if (level === 'medium') return 'risk-medium';
    return 'risk-low';
  }

  getRiskIcon(level: string): string {
    if (level === 'critical') return 'error';
    if (level === 'high') return 'warning';
    if (level === 'medium') return 'info';
    return 'check_circle';
  }

  getRiskMessage(level: string): string {
    if (level === 'critical') return 'Severe risk detected. Please seek emergency or doctor immediately.';
    if (level === 'high') return 'High probability – consider consulting a doctor soon.';
    if (level === 'medium') return 'Moderate risk – monitor and consider a check-up.';
    return 'Your vitals are within normal range.';
  }

  downloadPdf(): void {
    if (!this.report) return;
    const patientName = this.auth.user()?.displayName ?? this.auth.user()?.email ?? null;
    this.healthReportPdf.downloadReport(this.report, patientName);
    this.snackbar.success('Report downloaded as PDF.');
  }
}
