/**
 * Production Firebase config. Use the same values as development or separate project.
 * For Vercel: set env vars (e.g. NG_APP_FIREBASE_API_KEY) and use them here if you use a build that injects env.
 */
export const environment = {
  production: true,
  firebase: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT.appspot.com',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID',
  },
  adminEmails: ['shreshth@yourdomain.com'] as string[],
};
