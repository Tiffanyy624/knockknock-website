import { db } from '../firebaseApp';
import { collection, doc, getDocs, setDoc } from 'firebase/firestore';

export interface SeriesOverride {
  price?: number;
  featured?: boolean;
  active?: boolean;
}

export async function getSeriesOverrides(): Promise<Record<string, SeriesOverride>> {
  try {
    const snap = await getDocs(collection(db, 'seriesConfig'));
    const result: Record<string, SeriesOverride> = {};
    snap.docs.forEach(d => { result[d.id] = d.data() as SeriesOverride; });
    return result;
  } catch {
    return {};
  }
}

export async function saveSeriesOverride(seriesId: string, data: SeriesOverride): Promise<void> {
  await setDoc(doc(db, 'seriesConfig', seriesId), data, { merge: true });
}
