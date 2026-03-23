import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { productsData } from '../data/products';
import { useStore } from '../store/useStore';
import UnboxingModal from '../components/UnboxingModal';
import { Check, ShoppingBag } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, unlockCharacter } = useStore();
  const navigate = useNavigate();
  
  const [isUnboxing, setIsUnboxing] = useState(false);
  const [unboxedCharacter, setUnboxedCharacter] = useState<any>(null);
  const [selectedItems, setSelectedItems] = useState<string[]>(cart.map(item => item.seriesId));

  // Hydrate cart items with product data
  const cartItems = cart.map(item => {
    const series = productsData.find(p => p.id === item.seriesId);
    return { ...item, series };
  }).filter(item => item.series !== undefined);

  const selectedCartItems = cartItems.filter(item => selectedItems.includes(item.seriesId));

  const subtotal = selectedCartItems.reduce((acc, item) => acc + (item.series!.price * item.quantity), 0);
  const shipping = selectedCartItems.length > 0 ? 5 : 0;
  const tax = selectedCartItems.length > 0 ? 3 : 0;
  const total = subtotal + shipping + tax;

  const handleSelectAll = () => {
    if (selectedItems.length === cartItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map(item => item.seriesId));
    }
  };

  const toggleItemSelection = (seriesId: string) => {
    if (selectedItems.includes(seriesId)) {
      setSelectedItems(selectedItems.filter(id => id !== seriesId));
    } else {
      setSelectedItems([...selectedItems, seriesId]);
    }
  };

  const handleCheckout = () => {
    if (selectedCartItems.length === 0) return;
    
    // Navigate to checkout page instead of unboxing directly
    navigate('/checkout');
  };

  const handleUnboxClose = () => {
    setIsUnboxing(false);
    if (unboxedCharacter) {
      unlockCharacter(unboxedCharacter.id);
      // Remove selected items from cart
      selectedItems.forEach(id => removeFromCart(id));
      navigate('/collection');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center">
        <div className="bg-gray-50 p-12 rounded-3xl max-w-lg w-full">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-500" />
          </div>
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any blind boxes yet. Discover the magic waiting for you!
          </p>
          <Link
            to="/product"
            className="bg-black text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all inline-block"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-6xl mx-auto bg-white">
      
      {/* Progress Bar */}
      <div className="flex justify-center items-center mb-16">
        <div className="flex items-center">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold z-10">
              1
            </div>
            <span className="text-sm mt-2 text-gray-900">cart</span>
          </div>
          <div className="w-32 h-px bg-gray-300 -mt-6 mx-2" />
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-white border border-black text-black flex items-center justify-center text-sm font-bold z-10">
              2
            </div>
            <span className="text-sm mt-2 text-gray-500">checkout</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Left Column: Cart Items */}
        <div className="lg:col-span-2">
          {/* Select All */}
          <div className="flex items-center gap-4 mb-6">
            <button 
              onClick={handleSelectAll}
              className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${selectedItems.length === cartItems.length ? 'bg-[#222] border-[#222]' : 'border-gray-300'}`}
            >
              {selectedItems.length === cartItems.length && <Check className="w-4 h-4 text-white" />}
            </button>
            <span className="font-medium text-gray-900">Select All</span>
          </div>

          <div className="space-y-8">
            {cartItems.map((item) => (
              <motion.div
                key={item.seriesId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-6"
              >
                <button 
                  onClick={() => toggleItemSelection(item.seriesId)}
                  className={`w-6 h-6 mt-2 rounded-full flex items-center justify-center border transition-colors shrink-0 ${selectedItems.includes(item.seriesId) ? 'bg-[#222] border-[#222]' : 'border-gray-300'}`}
                >
                  {selectedItems.includes(item.seriesId) && <Check className="w-4 h-4 text-white" />}
                </button>

                <div className="w-48 h-48 bg-[#f4f4f4] rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-4">
                  <img src={item.series!.image} alt={item.series!.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                </div>
                
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8">{item.series!.name}</h3>
                  
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => updateQuantity(item.seriesId, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-400 border border-gray-300 hover:bg-gray-50 transition-colors"
                      >
                        -
                      </button>
                      <div className="w-4 flex items-center justify-center font-bold text-gray-900">
                        {item.quantity}
                      </div>
                      <button 
                        onClick={() => updateQuantity(item.seriesId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-900 border border-gray-900 hover:bg-gray-50 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.seriesId)}
                      className="text-xs font-medium text-[#4a6b8c] hover:text-[#2c4259] underline uppercase tracking-wider ml-4"
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-[#f4f4f4] rounded-xl p-8 sticky top-32">
            <button
              onClick={handleCheckout}
              disabled={selectedCartItems.length === 0}
              className="w-full bg-[#00c4a7] text-white px-8 py-4 rounded-md font-medium hover:bg-[#00b398] transition-colors mb-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Place Order
            </button>
            
            <p className="text-sm text-gray-500 mb-8 leading-relaxed">
              By placing your order, you agree to our company <br/>
              <Link to="#" className="text-gray-700 hover:underline">Privacy policy</Link> and <Link to="#" className="text-gray-700 hover:underline">Conditions of use</Link>.
            </p>

            <div className="h-px bg-gray-300 mb-8" />

            <h3 className="text-xl font-display font-medium text-gray-900 mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8 text-sm text-gray-500">
              <div className="flex justify-between">
                <span>Items ({selectedCartItems.reduce((acc, item) => acc + item.quantity, 0)})</span>
                <span>{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping and handling:</span>
                <span>{shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax Collected:</span>
                <span>{tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="h-px bg-gray-300 mb-6" />

            <div className="flex justify-between items-center">
              <span className="text-lg font-medium text-gray-900">Order Total:</span>
              <span className="text-xl font-medium text-gray-900">{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <UnboxingModal
        isOpen={isUnboxing}
        onClose={handleUnboxClose}
        character={unboxedCharacter}
      />
    </div>
  );
}
