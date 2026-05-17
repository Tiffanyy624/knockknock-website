import { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { productsData } from '../data/products';
import type { Series } from '../store/useStore';

export function useProducts(): Series[] {
  const overrides = useStore(s => s.seriesOverrides);
  return useMemo(
    () =>
      productsData.map(s => ({
        ...s,
        price: overrides[s.id]?.price ?? s.price,
        featured: overrides[s.id]?.featured ?? s.featured ?? false,
        active: overrides[s.id]?.active ?? true,
      })),
    [overrides]
  );
}
