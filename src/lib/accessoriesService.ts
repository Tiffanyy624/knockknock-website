import { collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebaseApp';
import type { AccessoryItem } from '../data/accessories';
import { phoneCaseProducts, keychainProducts } from '../data/accessories';

export type AccessoryKind = 'phone-case' | 'keychain';
export type AccessoryDoc = AccessoryItem & { kind: AccessoryKind };

export async function getAllAccessories(): Promise<AccessoryDoc[]> {
  try {
    const snap = await getDocs(collection(db, 'accessories'));
    if (snap.empty) return [];
    return snap.docs.map((d) => d.data() as AccessoryDoc);
  } catch {
    return [];
  }
}

export async function saveAccessory(item: AccessoryDoc): Promise<boolean> {
  try {
    await setDoc(doc(db, 'accessories', item.id), item);
    return true;
  } catch {
    return false;
  }
}

export async function deleteAccessory(id: string): Promise<boolean> {
  try {
    await deleteDoc(doc(db, 'accessories', id));
    return true;
  } catch {
    return false;
  }
}

export async function seedDefaultAccessories(): Promise<boolean> {
  try {
    await Promise.all([
      ...phoneCaseProducts.map((item) =>
        setDoc(doc(db, 'accessories', item.id), { ...item, kind: 'phone-case' as AccessoryKind }),
      ),
      ...keychainProducts.map((item) =>
        setDoc(doc(db, 'accessories', item.id), { ...item, kind: 'keychain' as AccessoryKind }),
      ),
    ]);
    return true;
  } catch {
    return false;
  }
}
