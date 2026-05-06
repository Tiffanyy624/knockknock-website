import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Character {
  id: string;
  name: string;
  seriesId: string;
  rarity: 'Common' | 'Rare' | 'Secret';
  story: string;
  image: string;
  silhouette: string;
  color: string;
}

export interface Series {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  characters: Character[];
  featured?: boolean;
  /** Circular gallery art strip (per series). Character portraits are appended in ProductDetail unless galleryAppendCharacters is false. */
  galleryStrip?: { image: string; text: string }[];
  /** When false, circular gallery uses only galleryStrip (no character portraits appended). Default true. */
  galleryAppendCharacters?: boolean;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  gender: string;
  address: string;
  country: string;
}

export interface OrderItem {
  id: string;
  seriesId: string;
  date: string;
  status: 'to-unbox' | 'unboxed';
  characterId?: string;
}

interface StoreState {
  user: User | null;
  cart: { seriesId: string; quantity: number }[];
  collection: string[]; // Character IDs
  wishlist: string[]; // Series IDs
  characterWishlist: string[]; // Character IDs
  orders: OrderItem[]; // Purchased boxes
  login: (user: User) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addToCart: (seriesId: string, quantity: number) => void;
  removeFromCart: (seriesId: string) => void;
  updateQuantity: (seriesId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: () => void;
  unboxItem: (orderId: string, characterId: string) => void;
  unlockCharacter: (characterId: string) => void;
  addToWishlist: (seriesId: string) => void;
  removeFromWishlist: (seriesId: string) => void;
  toggleCharacterWishlist: (characterId: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      user: null,
      cart: [],
      collection: [],
      wishlist: [],
      characterWishlist: [],
      orders: [],
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      updateProfile: (data) => 
        set((state) => ({ 
          user: state.user ? { ...state.user, ...data } : null 
        })),
      addToCart: (seriesId, quantity) =>
        set((state) => {
          const existing = state.cart.find((item) => item.seriesId === seriesId);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.seriesId === seriesId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { seriesId, quantity }] };
        }),
      removeFromCart: (seriesId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.seriesId !== seriesId),
        })),
      updateQuantity: (seriesId, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.seriesId === seriesId
              ? { ...item, quantity: Math.max(1, quantity) }
              : item
          ),
        })),
      clearCart: () => set({ cart: [] }),
      placeOrder: () =>
        set((state) => {
          const newOrders = state.cart.flatMap((item) =>
            Array.from({ length: item.quantity }).map(() => ({
              id: Math.random().toString(36).substring(2, 11),
              seriesId: item.seriesId,
              date: new Date().toISOString(),
              status: 'to-unbox' as const,
            }))
          );
          return {
            cart: [],
            orders: [...state.orders, ...newOrders],
          };
        }),
      unboxItem: (orderId, characterId) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? { ...order, status: 'unboxed', characterId }
              : order
          ),
          collection: state.collection.includes(characterId)
            ? state.collection
            : [...state.collection, characterId],
        })),
      unlockCharacter: (characterId) =>
        set((state) => ({
          collection: state.collection.includes(characterId)
            ? state.collection
            : [...state.collection, characterId],
        })),
      addToWishlist: (seriesId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(seriesId)
            ? state.wishlist
            : [...state.wishlist, seriesId],
        })),
      removeFromWishlist: (seriesId) =>
        set((state) => ({
          wishlist: state.wishlist.filter((id) => id !== seriesId),
        })),
      toggleCharacterWishlist: (characterId) =>
        set((state) => ({
          characterWishlist: state.characterWishlist.includes(characterId)
            ? state.characterWishlist.filter((id) => id !== characterId)
            : [...state.characterWishlist, characterId],
        })),
    }),
    {
      name: 'momo-blind-box-storage',
    }
  )
);
