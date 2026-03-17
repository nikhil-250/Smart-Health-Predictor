import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

import { routes } from './app.routes';
import { environment } from '../environments/environment';
import { AuthService } from './core/services/auth.service';
import { FirestoreService } from './core/services/firestore.service';
import { MockAuthService } from './core/services/mock-auth.service';
import { MockFirestoreService } from './core/services/mock-firestore.service';

const useDemoMode = environment.firebase?.apiKey === 'YOUR_API_KEY';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    ...(useDemoMode
      ? [
          { provide: AuthService, useClass: MockAuthService },
          { provide: FirestoreService, useClass: MockFirestoreService },
        ]
      : [
          provideFirebaseApp(() => initializeApp(environment.firebase)),
          provideAuth(() => getAuth()),
          provideFirestore(() => getFirestore()),
        ]),
  ],
};
