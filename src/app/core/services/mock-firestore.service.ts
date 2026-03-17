import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HealthReport } from '../models/health-report.model';

const USERS_KEY = 'smart_health_demo_firestore_users';
const REPORTS_KEY = 'smart_health_demo_firestore_reports';

/** Demo Firestore when Firebase is not configured. Data stored in localStorage. */
@Injectable()
export class MockFirestoreService {
  private getUsers(): Record<string, { name?: string; email?: string }> {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private setUsers(users: Record<string, { name?: string; email?: string }>): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  private getReports(): HealthReport[] {
    try {
      const raw = localStorage.getItem(REPORTS_KEY);
      if (!raw) return [];
      const list = JSON.parse(raw) as (HealthReport & { createdAt?: string })[];
      return list.map((r) => ({
        ...r,
        createdAt: r.createdAt ? new Date(r.createdAt) : new Date(),
      }));
    } catch {
      return [];
    }
  }

  private setReports(list: HealthReport[]): void {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(list));
  }

  saveUser(uid: string, data: { name: string; email: string }): Promise<void> {
    const users = this.getUsers();
    users[uid] = { ...users[uid], ...data };
    this.setUsers(users);
    return Promise.resolve();
  }

  getHealthReports(userId: string, maxCount = 10): Observable<HealthReport[]> {
    const list = this.getReports()
      .filter((r) => r.userId === userId)
      .sort((a, b) => new Date(b.createdAt as Date).getTime() - new Date(a.createdAt as Date).getTime())
      .slice(0, maxCount);
    return of(list);
  }

  saveHealthReport(report: Omit<HealthReport, 'id' | 'createdAt'>): Promise<string> {
    const list = this.getReports();
    const id = 'report_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    const created = new Date();
    list.unshift({ ...report, id, createdAt: created } as HealthReport);
    this.setReports(list);
    return Promise.resolve(id);
  }

  getReportById(reportId: string): Promise<HealthReport | null> {
    const found = this.getReports().find((r) => r.id === reportId);
    return Promise.resolve(found ?? null);
  }

  getAllHealthReports(maxCount = 200): Observable<HealthReport[]> {
    const list = this.getReports()
      .sort((a, b) => new Date(b.createdAt as Date).getTime() - new Date(a.createdAt as Date).getTime())
      .slice(0, maxCount);
    return of(list);
  }

  getUserById(uid: string): Promise<{ name?: string; email?: string } | null> {
    const users = this.getUsers();
    const u = users[uid];
    return Promise.resolve(u ?? null);
  }
}
