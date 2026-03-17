import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';
import { FirestoreService } from '../../core/services/firestore.service';
import { HealthReport } from '../../core/models/health-report.model';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { CarouselComponent } from '../../shared/carousel/carousel.component';

Chart.register(...registerables);

const HEALTH_TIPS = [
  { id: 1, title: 'Stay hydrated', body: 'Aim for 8 glasses of water a day to support overall health.', icon: 'water_drop' },
  { id: 2, title: 'Move daily', body: '30 minutes of moderate activity can improve heart health and mood.', icon: 'directions_walk' },
  { id: 3, title: 'Sleep well', body: '7–9 hours of quality sleep helps recovery and immune function.', icon: 'bedtime' },
  { id: 4, title: 'Check vitals', body: 'Track your BP and sugar regularly if you have risk factors.', icon: 'monitor_heart' },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    CarouselComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('riskChart') riskChartRef!: ElementRef<HTMLCanvasElement>;
  private chart: Chart<'doughnut'> | null = null;
  chartReady = false;
  reports: HealthReport[] = [];
  healthTips = HEALTH_TIPS;
  /** Tips duplicated for infinite carousel (first + duplicate). */
  get healthTipsForCarousel(): typeof HEALTH_TIPS {
    return [...this.healthTips, ...this.healthTips];
  }

  constructor(
    public auth: AuthService,
    private firestore: FirestoreService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const user = this.auth.user();
    if (user?.uid) {
      this.firestore.getHealthReports(user.uid, 10).subscribe((list) => {
        this.reports = list;
        this.updateChart();
        this.cdr.markForCheck();
      });
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initChart(), 100);
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
    this.chart = null;
  }

  private initChart(): void {
    if (!this.riskChartRef?.nativeElement) return;
    const el = this.riskChartRef.nativeElement;
    const parent = el.parentElement;
    if (parent && parent.offsetWidth === 0) return;

    const config: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        labels: ['Low', 'Medium', 'High'],
        datasets: [
          {
            data: [1, 0, 0],
            backgroundColor: ['#22c55e', '#eab308', '#ef4444'],
            hoverBackgroundColor: ['#4ade80', '#fbbf24', '#f87171'],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true,
              color: '#94a3b8',
              font: { size: 13 },
            },
          },
        },
      },
    };
    this.chart = new Chart(el, config);
    this.chartReady = true;
    this.updateChart();
    this.cdr.markForCheck();
  }

  private updateChart(): void {
    if (!this.chart) {
      if (this.riskChartRef?.nativeElement) this.initChart();
      return;
    }
    const low = this.reports.filter((r) => r.prediction?.riskLevel === 'low').length;
    const medium = this.reports.filter((r) => r.prediction?.riskLevel === 'medium').length;
    const high = this.reports.filter((r) => r.prediction?.riskLevel === 'high' || r.prediction?.riskLevel === 'critical').length;
    this.chart.data.datasets[0].data = [low || 0, medium || 0, high || 0];
    if (low === 0 && medium === 0 && high === 0) {
      this.chart.data.datasets[0].data = [1, 0, 0];
    }
    this.chart.update('active');
  }

  getUserName(): string {
    return this.auth.user()?.displayName || this.auth.user()?.email || 'User';
  }

  getRiskClass(level: string): string {
    if (level === 'critical') return 'risk-critical';
    if (level === 'high') return 'risk-high';
    if (level === 'medium') return 'risk-medium';
    return 'risk-low';
  }

  formatDate(d: Date | unknown): string {
    if (!d) return '';
    const date = d instanceof Date ? d : (d as { toDate?: () => Date })?.toDate?.() ?? new Date(d as string);
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'short' }).format(date);
  }

  get totalReports(): number {
    return this.reports.length;
  }

  get lastReport(): HealthReport | null {
    return this.reports[0] ?? null;
  }
}
