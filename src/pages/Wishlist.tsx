import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { productsData } from '../data/products';
import { Heart } from 'lucide-react';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useStore();

  // Hydrate wishlist items with product data
  const wishlistItems = wishlist
    .map(id => productsData.find(p => p.id === id))
    .filter(item => item !== undefined);

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center">
        <div className="bg-gray-50 p-12 rounded-3xl max-w-lg w-full">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-gray-500" />
          </div>
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-8">
            Save your favorite blind boxes here and come back to them later.
          </p>
          <Link
            to="/product"
            className="bg-black text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all inline-block"
          >
            Discover Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-5xl mx-auto bg-white">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-display font-black text-black uppercase tracking-tight">
          MY WISHLIST
        </h1>
      </div>

      <div className="flex justify-end mb-4">
        <span className="text-sm font-semibold text-black">
          {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <div className="border-t border-gray-200">
        {wishlistItems.map((item) => (
          <div key={item!.id} className="flex flex-col sm:flex-row py-8 border-b border-gray-200 gap-8 relative group">
            {/* Image */}
            <Link to={`/product/${item!.id}`} className="shrink-0">
              <div className="w-48 h-48 bg-[#f5f5f5] flex items-center justify-center p-4">
                <img 
                  src={item!.image} 
                  alt={item!.name} 
                  className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
            </Link>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-start pt-2">
              <Link to={`/product/${item!.id}`}>
                <h3 className="text-lg font-bold text-black hover:underline">
                  {item!.name}
                </h3>
              </Link>
              <p className="text-sm text-gray-500 mt-1">
                Style : 1 Set
              </p>
              <div className="text-xl font-medium text-[#d32f2f] mt-4">
                ${item!.price.toFixed(2)}
              </div>
            </div>

            {/* Remove Button */}
            <div className="absolute bottom-8 right-0">
              <button
                onClick={() => removeFromWishlist(item!.id)}
                className="text-sm font-semibold text-black hover:text-gray-500 underline uppercase tracking-widest transition-colors"
              >
                REMOVE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
