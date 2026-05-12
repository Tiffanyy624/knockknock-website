import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebaseApp';
import type { OrderItem, SavedAddress, AccessoryCartItem, AccessoryOrderItem } from '../store/useStore';

export interface FirestoreUserData {
  profile: {
    name: string;
    email: string;
    phone: string;
    gender: string;
    address: string;
    country: string;
  };
  orders: OrderItem[];
  accessoryOrders: AccessoryOrderItem[];
  collection: string[];
  wishlist: string[];
  characterWishlist: string[];
  savedAddresses: SavedAddress[];
  cart: { seriesId: string; quantity: number; isWholeBox?: boolean }[];
  accessoryCart: AccessoryCartItem[];
}

export async function loadUserData(uid: string): Promise<FirestoreUserData | null> {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as FirestoreUserData;
  } catch {
    return null;
  }
}

export async function saveUserData(uid: string, data: FirestoreUserData): Promise<boolean> {
  try {
    await setDoc(doc(db, 'users', uid), data, { merge: true });
    return true;
  } catch {
    return false;
  }
}
