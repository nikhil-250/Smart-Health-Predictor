/**
 * Replace ALL placeholders with your Firebase project config.
 * Get them from: Firebase Console → Project settings → Your apps → SDK setup and configuration.
 * If you see "auth/api-key-not-valid", your apiKey (and other fields) are still placeholders.
 */
export const environment = {
  production: false,
  firebase: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT.appspot.com',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID',
  },
  /** Admin emails that can see all users' data (e.g. your Vercel-deployed app admin). */
  adminEmails: ['shreshth@yourdomain.com'] as string[],
};
