import { FirebaseError } from 'firebase/app';

/** User-facing copy for Firebase Auth errors (console still has full details). */
export function formatFirebaseAuthError(err: unknown, isSignup: boolean): string {
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case 'auth/email-already-in-use':
        return 'This email is already registered. Switch to Login or use another email.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/weak-password':
        return 'Password is too weak. Use at least 6 characters.';
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return isSignup
          ? 'Could not create account. Please check your password and try again.'
          : 'Wrong email or password. If you do not have an account yet, switch to Sign up.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Wait a few minutes and try again.';
      case 'auth/network-request-failed':
        return 'Network error. Check your connection and try again.';
      case 'auth/unauthorized-domain':
        return 'This website domain is not authorized. In Firebase Console → Authentication → Settings, add tyknock-46c05.web.app under Authorized domains.';
      case 'auth/operation-not-allowed':
        return 'Email/password sign-in is turned off. In Firebase Console → Authentication → Sign-in method, enable Email/Password.';
      default:
        return err.message || 'Something went wrong. Please try again.';
    }
  }
  if (err instanceof Error) {
    return err.message;
  }
  return 'Something went wrong. Please try again.';
}
