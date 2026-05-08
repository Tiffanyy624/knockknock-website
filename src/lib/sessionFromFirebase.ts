import type { User as FirebaseUser } from 'firebase/auth';
import type { User as StoreUser } from '../store/useStore';

export function storeUserFromFirebase(user: FirebaseUser): StoreUser {
  return {
    uid: user.uid,
    name: user.displayName || user.email?.split('@')[0] || 'Member',
    email: user.email || '',
    phone: user.phoneNumber || '',
    gender: '',
    address: '',
    country: '',
  };
}
