import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FirestoreService } from '../../core/services/firestore.service';
import { HealthReport } from '../../core/models/health-report.model';

interface ReportRow extends HealthReport {
  userDisplay?: string;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent implements OnInit {
  dataSource = new MatTableDataSource<ReportRow>([]);
  loading = true;
  displayedColumns = ['date', 'user', 'disease', 'risk', 'action'];

  constructor(private firestore: FirestoreService) {}

  ngOnInit(): void {
    this.firestore.getAllHealthReports(200).subscribe({
      next: (list) => {
        const withUser = list.map((r) => ({ ...r, userDisplay: r.userId } as ReportRow));
        this.dataSource.data = withUser;
        this.loadUserNames();
      },
      error: () => (this.loading = false),
      complete: () => (this.loading = false),
    });
  }

  private loadUserNames(): void {
    const reports = this.dataSource.data;
    const uids = [...new Set(reports.map((r) => r.userId))];
    uids.forEach((uid) => {
      this.firestore.getUserById(uid).then((user) => {
        const name = user?.name || user?.email || uid;
        reports.forEach((r) => {
          if (r.userId === uid) r.userDisplay = name;
        });
        this.dataSource.data = [...reports];
      });
    });
  }

  getRiskClass(level: string): string {
    if (level === 'critical') return 'risk-critical';
    if (level === 'high') return 'risk-high';
    if (level === 'medium') return 'risk-medium';
    return 'risk-low';
  }

  formatDate(d: Date | unknown): string {
    if (!d) return '—';
    const date = d instanceof Date ? d : (d as { toDate?: () => Date })?.toDate?.() ?? new Date(d as string);
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }
}
