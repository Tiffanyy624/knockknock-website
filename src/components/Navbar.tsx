import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, User } from 'lucide-react';
import { useStore } from '../store/useStore';
import AuthModal from './AuthModal';

export default function Navbar() {
  const cart = useStore((state) => state.cart);
  const wishlist = useStore((state) => state.wishlist);
  const user = useStore((state) => state.user);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleUserClick = () => {
    if (user) {
      navigate('/profile');
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-stone-200/55 bg-[color-mix(in_srgb,_rgb(250_249_247)_72%,_transparent)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-[color-mix(in_srgb,_rgb(250_249_247)_58%,_transparent)]">
        <div className="layout-prose flex h-[4.5rem] max-w-full items-center justify-between md:h-20">
          {/* Left: Logo */}
          <Link to="/" className="flex items-center">
            <span 
              className="font-logo text-3xl font-bold tracking-wide" 
              style={{ color: '#85e0e0' }}
            >
              KNOCKKNOCK
            </span>
          </Link>

          {/* Center: Menu */}
          <div className="hidden items-center gap-9 md:flex">
            {['Home', 'Product', 'Category', 'Unboxing', 'About Us'].map((item) => (
              <Link
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                className="text-[13px] font-medium tracking-wide text-stone-600 transition-colors hover:text-stone-950"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Right: Icons */}
          <div className="flex items-center gap-5 md:gap-6">
            <Link to="/wishlist" className="relative text-stone-600 transition-colors hover:text-stone-950" aria-label="Wishlist">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={handleUserClick}
              className="relative text-stone-600 transition-colors hover:text-stone-950"
              aria-label={user ? 'Account' : 'Sign in'}
            >
              <User className="w-5 h-5" />
              {user && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
              )}
            </button>
            <Link to="/cart" className="relative text-stone-600 transition-colors hover:text-stone-950" aria-label="Cart">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  );
}

