import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  doc,
  getDoc,
  setDoc,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { HealthReport } from '../models/health-report.model';

@Injectable({ providedIn: 'root' })
export class FirestoreService {
  private usersCol = 'users';
  private reportsCol = 'healthReports';

  constructor(private firestore: Firestore) {}

  saveUser(uid: string, data: { name: string; email: string }): Promise<void> {
    const userRef = doc(this.firestore, this.usersCol, uid);
    return setDoc(userRef, { ...data, updatedAt: new Date() }, { merge: true });
  }

  getHealthReports(userId: string, maxCount = 10): Observable<HealthReport[]> {
    const reportsRef = collection(this.firestore, this.reportsCol);
    const q = query(
      reportsRef,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(maxCount)
    );
    return new Observable<HealthReport[]>((subscriber) => {
      getDocs(q).then((snapshot) => {
        const list: HealthReport[] = snapshot.docs.map((d) => {
          const data = d.data() as Record<string, unknown>;
          const createdAt = data['createdAt'] && typeof (data['createdAt'] as { toDate?: () => Date }).toDate === 'function'
            ? (data['createdAt'] as { toDate: () => Date }).toDate()
            : (data['createdAt'] as Date);
          return { id: d.id, ...data, createdAt } as HealthReport;
        });
        subscriber.next(list);
        subscriber.complete();
      }).catch((err) => subscriber.error(err));
    });
  }

  saveHealthReport(report: Omit<HealthReport, 'id' | 'createdAt'>): Promise<string> {
    const reportsRef = collection(this.firestore, this.reportsCol);
    const payload = {
      ...report,
      createdAt: new Date(),
    };
    return addDoc(reportsRef, payload).then((ref) => ref.id);
  }

  getReportById(reportId: string): Promise<HealthReport | null> {
    const reportRef = doc(this.firestore, this.reportsCol, reportId);
    return getDoc(reportRef).then((snap) => {
      if (!snap.exists()) return null;
      const data = snap.data();
      return {
        id: snap.id,
        ...data,
        createdAt: data['createdAt']?.toDate?.() ?? data['createdAt'],
      } as HealthReport;
    });
  }

  /** All health reports (admin only). Requires Firestore index on createdAt desc. */
  getAllHealthReports(maxCount = 200): Observable<HealthReport[]> {
    const reportsRef = collection(this.firestore, this.reportsCol);
    const q = query(
      reportsRef,
      orderBy('createdAt', 'desc'),
      limit(maxCount)
    );
    return new Observable<HealthReport[]>((subscriber) => {
      getDocs(q).then((snapshot) => {
        const list: HealthReport[] = snapshot.docs.map((d) => {
          const data = d.data() as Record<string, unknown>;
          const createdAt = data['createdAt'] && typeof (data['createdAt'] as { toDate?: () => Date }).toDate === 'function'
            ? (data['createdAt'] as { toDate: () => Date }).toDate()
            : (data['createdAt'] as Date);
          return { id: d.id, ...data, createdAt } as HealthReport;
        });
        subscriber.next(list);
        subscriber.complete();
      }).catch((err) => subscriber.error(err));
    });
  }

  /** Get user profile by uid (for admin display). */
  getUserById(uid: string): Promise<{ name?: string; email?: string } | null> {
    const userRef = doc(this.firestore, this.usersCol, uid);
    return getDoc(userRef).then((snap) => {
      if (!snap.exists()) return null;
      const d = snap.data();
      return { name: d['name'], email: d['email'] };
    });
  }
}
