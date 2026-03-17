import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '../../../environments/environment';

const STORAGE_KEY = 'smart_health_demo_users';
const CURRENT_USER_KEY = 'smart_health_demo_current';

interface StoredUser {
  uid: string;
  email: string;
  password: string;
  name: string;
}

/** Demo auth when Firebase is not configured. Data stored in localStorage. */
@Injectable()
export class MockAuthService {
  private currentUser = signal<User | null>(this.loadCurrentUser());
  readonly user = computed(() => this.currentUser());

  constructor(private router: Router) {}

  private loadCurrentUser(): User | null {
    try {
      const raw = sessionStorage.getItem(CURRENT_USER_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }

  private getUsers(): StoredUser[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveUsers(users: StoredUser[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }

  private setCurrentUser(u: User | null): void {
    this.currentUser.set(u);
    if (u) sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(u));
    else sessionStorage.removeItem(CURRENT_USER_KEY);
  }

  login(email: string, password: string): Observable<void> {
    const users = this.getUsers();
    const normalized = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === normalized && u.password === password);
    if (!found) {
      return new Observable((sub) => {
        sub.error(new Error('Invalid email or password.'));
      });
    }
    this.setCurrentUser({
      uid: found.uid,
      email: found.email,
      displayName: found.name,
      photoURL: null,
    });
    return of(void 0);
  }

  signup(email: string, password: string, displayName: string): Observable<void> {
    const users = this.getUsers();
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      return new Observable((sub) => {
        sub.error(new Error('An account with this email already exists.'));
      });
    }
    const uid = 'demo_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    users.push({ uid, email: email.trim(), password, name: displayName || email });
    this.saveUsers(users);
    this.setCurrentUser({
      uid,
      email: email.trim(),
      displayName: displayName || email,
      photoURL: null,
    });
    return of(void 0);
  }

  logout(): Observable<void> {
    this.setCurrentUser(null);
    this.router.navigate(['/']);
    return of(void 0);
  }

  forgotPassword(email: string): Observable<void> {
    return of(void 0);
  }

  loginWithGoogle(): Observable<void> {
    return new Observable((sub) => {
      sub.error(new Error('Google sign-in is not available in demo mode. Use email/password.'));
    });
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  isAdmin(): boolean {
    const email = this.currentUser()?.email?.toLowerCase?.();
    if (!email) return false;
    const admins = (environment as { adminEmails?: string[] }).adminEmails ?? [];
    return admins.some((e) => e?.toLowerCase?.() === email);
  }
}
