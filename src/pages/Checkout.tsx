import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { productsData } from '../data/products';
import { CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Checkout() {
  const { cart, placeOrder } = useStore();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  // Hydrate cart items with product data
  const cartItems = cart.map(item => {
    const series = productsData.find(p => p.id === item.seriesId);
    return { ...item, series };
  }).filter(item => item.series !== undefined);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.series!.price * item.quantity), 0);
  const shipping = cartItems.length > 0 ? 5 : 0;
  const tax = cartItems.length > 0 ? 3 : 0;
  const total = subtotal + shipping + tax;

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      placeOrder();
      setIsProcessing(false);
      navigate('/unboxing');
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">No items to checkout</h2>
        <button onClick={() => navigate('/product')} className="bg-black text-white px-8 py-4 rounded-full font-bold">
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-5xl mx-auto bg-white">
      {/* Progress Bar */}
      <div className="flex justify-center items-center mb-16">
        <div className="flex items-center">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-sm font-bold z-10">
              <CheckIcon />
            </div>
            <span className="text-sm mt-2 text-gray-500">cart</span>
          </div>
          <div className="w-32 h-px bg-black -mt-6 mx-2" />
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold z-10">
              2
            </div>
            <span className="text-sm mt-2 text-gray-900">checkout</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Left: Payment Details */}
        <div>
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-8">Payment Details</h2>
          
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="w-6 h-6 text-gray-900" />
              <h3 className="font-bold text-gray-900">Credit Card</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Card Number</label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="0000 0000 0000 0000" 
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  />
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Expiry Date</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY" 
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">CVC</label>
                  <input 
                    type="text" 
                    placeholder="123" 
                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Cardholder Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-gray-500">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <span>Payments are secure and encrypted.</span>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div>
          <div className="bg-[#f4f4f4] rounded-2xl p-8 sticky top-32">
            <h3 className="text-xl font-display font-bold text-gray-900 mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8 max-h-64 overflow-y-auto pr-2">
              {cartItems.map((item) => (
                <div key={item.seriesId} className="flex gap-4 items-center">
                  <div className="w-16 h-16 bg-white rounded-md p-2 shrink-0">
                    <img src={item.series!.image} alt={item.series!.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-sm">{item.series!.name}</h4>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <div className="font-medium text-sm">
                    ${(item.series!.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="h-px bg-gray-300 mb-6" />

            <div className="space-y-3 mb-6 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="h-px bg-gray-300 mb-6" />

            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>

            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isProcessing ? (
                <>
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Processing...
                </>
              ) : (
                `Pay $${total.toFixed(2)}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  );
}
