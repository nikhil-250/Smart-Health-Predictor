import { Injectable, signal, computed } from '@angular/core';
import {
  Auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  user,
  User as FirebaseUser,
} from '@angular/fire/auth';
import { updateProfile } from 'firebase/auth';
import { Router } from '@angular/router';
import { Observable, from, map, catchError, of } from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(null);
  readonly user = computed(() => this.currentUser());

  constructor(private auth: Auth, private router: Router) {
    user(this.auth).subscribe((fbUser) => {
      if (fbUser) {
        this.currentUser.set(this.mapFirebaseUser(fbUser));
      } else {
        this.currentUser.set(null);
      }
    });
  }

  private mapFirebaseUser(fb: FirebaseUser): User {
    return {
      uid: fb.uid,
      email: fb.email ?? null,
      displayName: fb.displayName ?? fb.email ?? null,
      photoURL: fb.photoURL ?? null,
    };
  }

  login(email: string, password: string): Observable<void> {
    return from(signInWithEmailAndPassword(this.auth, email, password)).pipe(
      map(() => void 0),
      catchError((err) => {
        throw err;
      })
    );
  }

  signup(email: string, password: string, displayName: string): Observable<void> {
    return from(createUserWithEmailAndPassword(this.auth, email, password)).pipe(
      map((cred) => {
        if (cred.user) {
          updateProfile(cred.user, { displayName }).catch(() => {});
        }
        return void 0;
      }),
      catchError((err) => {
        throw err;
      })
    );
  }

  logout(): Observable<void> {
    return from(signOut(this.auth)).pipe(
      map(() => {
        this.currentUser.set(null);
        this.router.navigate(['/']);
        return void 0;
      })
    );
  }

  forgotPassword(email: string): Observable<void> {
    return from(sendPasswordResetEmail(this.auth, email)).pipe(
      map(() => void 0),
      catchError((err) => {
        throw err;
      })
    );
  }

  loginWithGoogle(): Observable<void> {
    return from(signInWithPopup(this.auth, new GoogleAuthProvider())).pipe(
      map(() => void 0),
      catchError((err) => {
        throw err;
      })
    );
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  /** True if the current user's email is in environment.adminEmails (e.g. Shreshth as admin). */
  isAdmin(): boolean {
    const email = this.currentUser()?.email?.toLowerCase?.();
    if (!email) return false;
    const admins = (environment as { adminEmails?: string[] }).adminEmails ?? [];
    return admins.some((e) => e?.toLowerCase?.() === email);
  }
}
