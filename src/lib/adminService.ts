import { db } from '../firebaseApp';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import type { OrderItem } from '../store/useStore';

export interface GlobalOrder {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  seriesId: string;
  date: string;
  status: 'to-unbox' | 'unboxed';
  shippingStatus?: 'processing' | 'shipped' | 'delivered';
  characterId?: string;
  price: number;
}

export async function checkIsAdmin(uid: string, _email: string): Promise<boolean> {
  // Run both reads in parallel — cuts cold-start latency roughly in half
  try {
    const [adminSnap, userSnap] = await Promise.all([
      getDoc(doc(db, 'admins', uid)).catch(() => null),
      getDoc(doc(db, 'users', uid)).catch(() => null),
    ]);
    if (adminSnap?.exists()) return true;
    if (userSnap?.exists() && userSnap.data()?.isAdmin === true) return true;
  } catch { /* fall through */ }
  return false;
}

export async function saveGlobalOrders(
  orders: OrderItem[],
  user: { uid: string; name: string; email: string },
  priceMap: Record<string, number>
): Promise<boolean> {
  try {
    await Promise.all(
      orders.map((order) =>
        setDoc(doc(db, 'orders', order.id), {
          id: order.id,
          userId: user.uid,
          userName: user.name,
          userEmail: user.email,
          seriesId: order.seriesId,
          date: order.date,
          status: order.status,
          shippingStatus: order.shippingStatus ?? 'processing',
          price: priceMap[order.seriesId] ?? 0,
        })
      )
    );
    return true;
  } catch {
    return false;
  }
}

export async function updateOrderShippingStatus(
  orderId: string,
  userId: string,
  shippingStatus: 'processing' | 'shipped' | 'delivered'
): Promise<boolean> {
  try {
    await setDoc(doc(db, 'orders', orderId), { shippingStatus }, { merge: true });

    // Sync into the user's own document so their Profile tab reflects the change
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const data = userSnap.data();
      const updatedOrders = ((data.orders as OrderItem[]) ?? []).map((o) =>
        o.id === orderId ? { ...o, shippingStatus } : o
      );
      await setDoc(userRef, { orders: updatedOrders }, { merge: true });
    }
    return true;
  } catch {
    return false;
  }
}

export async function syncUnboxToGlobal(
  orderId: string,
  characterId: string
): Promise<void> {
  try {
    await setDoc(
      doc(db, 'orders', orderId),
      { status: 'unboxed', characterId },
      { merge: true }
    );
  } catch {
    // Non-blocking
  }
}

export async function getAllOrders(): Promise<GlobalOrder[]> {
  const snap = await getDocs(
    query(collection(db, 'orders'), orderBy('date', 'desc'))
  );
  return snap.docs.map((d) => d.data() as GlobalOrder);
}
