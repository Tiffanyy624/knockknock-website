import { Series } from '../store/useStore';

export const productsData: Series[] = [
  {
    id: 's1-starry-wish',
    name: 'MOMO – Starry Wish Series',
    description: 'A magical collection inspired by the night sky and Malaysian folklore of wishing upon the stars. Each MOMO doll brings a unique celestial blessing.',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=800&auto=format&fit=crop', // Placeholder box
    featured: true,
    characters: [
      {
        id: 'c1-luna',
        name: 'Luna MOMO',
        seriesId: 's1-starry-wish',
        rarity: 'Common',
        story: 'Luna loves to sit on the crescent moon, singing lullabies to the sleeping forest. Inspired by the gentle night breeze of the tropics.',
        image: 'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=800&auto=format&fit=crop',
        silhouette: 'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=800&auto=format&fit=crop&blur=100',
        color: '#AEC6CF'
      },
      {
        id: 'c2-stella',
        name: 'Stella MOMO',
        seriesId: 's1-starry-wish',
        rarity: 'Common',
        story: 'Stella catches falling stars and turns them into glowing lanterns. Her design features traditional batik patterns woven with starlight.',
        image: 'https://images.unsplash.com/photo-1581557991964-125469da3b8a?q=80&w=800&auto=format&fit=crop',
        silhouette: 'https://images.unsplash.com/photo-1581557991964-125469da3b8a?q=80&w=800&auto=format&fit=crop&blur=100',
        color: '#FFD1DC'
      },
      {
        id: 'c3-nova',
        name: 'Nova MOMO',
        seriesId: 's1-starry-wish',
        rarity: 'Rare',
        story: 'A rare sight, Nova only appears during meteor showers. She carries the hopes of those who dare to dream big.',
        image: 'https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?q=80&w=800&auto=format&fit=crop',
        silhouette: 'https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?q=80&w=800&auto=format&fit=crop&blur=100',
        color: '#E6E6FA'
      },
      {
        id: 'c4-aurora',
        name: 'Aurora MOMO',
        seriesId: 's1-starry-wish',
        rarity: 'Secret',
        story: 'The guardian of the cosmic dawn. Aurora is said to be born from the first light touching the peak of Mount Kinabalu.',
        image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
        silhouette: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop&blur=100',
        color: '#FDFD96'
      }
    ]
  },
  {
    id: 's2-rainforest',
    name: 'MOMO – Rainforest Whispers',
    description: 'Dive into the lush, mystical rainforests of Malaysia. These MOMOs are friends with the flora and fauna, hiding among giant ferns and ancient trees.',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=800&auto=format&fit=crop',
    characters: [
      {
        id: 'c5-fern',
        name: 'Fern MOMO',
        seriesId: 's2-rainforest',
        rarity: 'Common',
        story: 'Wearing a hat made of a giant fern leaf, this MOMO loves playing hide and seek in the dense jungle undergrowth.',
        image: 'https://images.unsplash.com/photo-1590845947698-8924d7409b56?q=80&w=800&auto=format&fit=crop',
        silhouette: 'https://images.unsplash.com/photo-1590845947698-8924d7409b56?q=80&w=800&auto=format&fit=crop&blur=100',
        color: '#B2D8B2'
      },
      {
        id: 'c6-rafflesia',
        name: 'Rafflesia MOMO',
        seriesId: 's2-rainforest',
        rarity: 'Rare',
        story: 'Inspired by the magnificent Rafflesia flower, this MOMO is bold, beautiful, and a rare find in the deep forest.',
        image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?q=80&w=800&auto=format&fit=crop',
        silhouette: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?q=80&w=800&auto=format&fit=crop&blur=100',
        color: '#FFB6C1'
      }
    ]
  }
];
