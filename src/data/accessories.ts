export type AccessoryVariant = {
  id: string;
  label: string;
};

export type AccessoryItem = {
  id: string;
  title: string;
  description: string;
  price: number;
  /** Public URL; omit for placeholder-only items */
  image?: string;
  /** Thumbnail strip; defaults to [image] when image is set */
  gallery?: string[];
  /** e.g. phone model options (phone-case only) */
  variants?: AccessoryVariant[];
};

export const phoneCaseProducts: AccessoryItem[] = [
  {
    id: 'pc-1',
    price: 12,
    title: 'FORGED IN LEGEND: Keris Soul-Binding Case',
    description:
      'A slim protective case finished with KNOCK myth language—designed to echo the Keris line from the Soul of Nusantara universe.',
    image: '/phone-case-1.webp',
    gallery: ['/phone-case-1.webp', '/phone-case-1-2.webp', '/phone-case-1-3.webp'],
    variants: [
      { id: 'iphone-16-pro', label: 'iPhone 16 Pro' },
      { id: 'iphone-16-pro-max', label: 'iPhone 16 Pro Max' },
    ],
  },
  {
    id: 'pc-2',
    price: 12,
    title: 'KERIS // Soul of Nusantara: Relic No.02',
    description:
      'Second relic in the Keris line—a case finish tuned to the same myth-metal story as the Soul of Nusantara series.',
    image: '/phone-case-2.webp',
    gallery: ['/phone-case-2.webp', '/phone-case-2-2.webp', '/phone-case-2-3.webp'],
    variants: [
      { id: 'iphone-16-pro', label: 'iPhone 16 Pro' },
      { id: 'iphone-16-pro-max', label: 'iPhone 16 Pro Max' },
    ],
  },
];

export const keychainProducts: AccessoryItem[] = [
  {
    id: 'kc-1',
    price: 12,
    title: 'Keris enamel key charm',
    description:
      'Metal and enamel charm from the KNOCK line. Clean weight, smooth hardware, made to live on your keys or bag.',
    image: '/keychain-1.webp',
    gallery: ['/keychain-1.webp', '/keychain-1-2.webp', '/keychain-1-3.webp'],
  },
  {
    id: 'kc-2',
    price: 12,
    title: 'Secret Forest Oracle: Emerald Dream-Catcher',
    description: 'Metal and enamel charm from the KNOCK line—a second relic tone in the same collectible language.',
    image: '/keychain-2.webp',
    gallery: ['/keychain-2.webp', '/keychain-2-2.webp', '/keychain-2-3.webp'],
  },
];
