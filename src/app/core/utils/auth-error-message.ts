/**
 * Returns a user-friendly message for Firebase Auth errors.
 * Handles invalid API key (missing or placeholder config).
 */
export function getAuthErrorMessage(err: unknown): string {
  const code = (err as { code?: string })?.code;
  const message = (err as { message?: string })?.message ?? '';

  if (code === 'auth/api-key-not-valid' || message.includes('api-key-not-valid')) {
    return 'Firebase is not configured. Add your real API key and config in src/environments/environment.ts (get them from Firebase Console → Project settings → Your apps).';
  }
  if (code === 'auth/invalid-api-key') {
    return 'Invalid Firebase API key. Check Project settings in Firebase Console.';
  }

  const cleaned = message.replace(/^Firebase:\s*/i, '');
  return cleaned || 'Something went wrong. Please try again.';
}
