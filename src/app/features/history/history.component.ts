import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';
import { FirestoreService } from '../../core/services/firestore.service';
import { HealthReport } from '../../core/models/health-report.model';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss',
})
export class HistoryComponent implements OnInit {
  reports: HealthReport[] = [];
  loading = true;

  constructor(
    private auth: AuthService,
    private firestore: FirestoreService
  ) {}

  ngOnInit(): void {
    const uid = this.auth.user()?.uid;
    if (uid) {
      this.firestore.getHealthReports(uid, 50).subscribe((list) => {
        this.reports = list;
        this.loading = false;
      });
    } else {
      this.loading = false;
    }
  }

  getRiskClass(level: string): string {
    if (level === 'critical') return 'risk-critical';
    if (level === 'high') return 'risk-high';
    if (level === 'medium') return 'risk-medium';
    return 'risk-low';
  }

  formatDate(d: Date | any): string {
    if (!d) return '';
    const date = d instanceof Date ? d : d?.toDate?.() ?? new Date(d);
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(date);
  }
}
