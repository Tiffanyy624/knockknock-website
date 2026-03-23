import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, ChevronRight, ChevronLeft, X, Share2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Placeholder from '../components/Placeholder';
import { useStore } from '../store/useStore';
import { productsData } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const [selectedCharacterIdx, setSelectedCharacterIdx] = useState<number | null>(null);
  const [isBoxModalOpen, setIsBoxModalOpen] = useState(false);
  const [selectedBoxes, setSelectedBoxes] = useState<number[]>([]);
  const { addToCart, wishlist, addToWishlist, removeFromWishlist } = useStore();
  const navigate = useNavigate();

  const product = productsData.find(p => p.id === id) || productsData[0];
  const isWishlisted = wishlist.includes(product.id);
  const boxCount = product.characters.length;

  const handleDrawOne = () => {
    setSelectedBoxes([]);
    setIsBoxModalOpen(true);
  };

  const handleBuyWholeBox = () => {
    setSelectedBoxes(Array.from({ length: boxCount }, (_, i) => i));
    setIsBoxModalOpen(true);
  };

  const toggleBoxSelection = (index: number) => {
    if (selectedBoxes.includes(index)) {
      setSelectedBoxes(selectedBoxes.filter(i => i !== index));
    } else {
      setSelectedBoxes([...selectedBoxes, index]);
    }
  };

  const handleSelectAll = () => {
    if (selectedBoxes.length === boxCount) {
      setSelectedBoxes([]);
    } else {
      setSelectedBoxes(Array.from({ length: boxCount }, (_, i) => i));
    }
  };

  const handleBuyNow = () => {
    if (selectedBoxes.length === 0) return;
    addToCart(product.id, selectedBoxes.length);
    setIsBoxModalOpen(false);
    navigate('/cart');
    window.scrollTo(0, 0);
  };

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const nextCharacter = () => {
    if (selectedCharacterIdx !== null) {
      setSelectedCharacterIdx((selectedCharacterIdx + 1) % product.characters.length);
    }
  };

  const prevCharacter = () => {
    if (selectedCharacterIdx !== null) {
      setSelectedCharacterIdx((selectedCharacterIdx - 1 + product.characters.length) % product.characters.length);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-24 px-6 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-8 uppercase tracking-wider">
        <Link to="/" className="hover:text-black transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/product" className="hover:text-black transition-colors">Products</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-900">{product.name}</span>
      </div>

      {/* Top Section */}
      <div className="grid lg:grid-cols-2 gap-16 mb-16">
        {/* Left: Main Box Image */}
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#fdfbf7] flex items-center justify-center p-12">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain mix-blend-multiply drop-shadow-xl" 
          />
        </div>

        {/* Right: Details & Actions */}
        <div className="flex flex-col justify-center">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-900 leading-tight pr-8">
              {product.name}
            </h1>
            <button 
              onClick={toggleWishlist}
              className={`transition-colors mt-2 ${
                isWishlisted ? 'text-red-500 hover:text-red-600' : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart className="w-6 h-6" fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>
          
          <div className="text-2xl font-semibold text-red-600 mb-2">RM{(product.price * 4.5).toFixed(2)}</div>
          <div className="text-sm text-red-500/80 mb-8">Free shipping from RM149.00</div>
          
          <div className="h-px bg-gray-200 w-full mb-8" />

          <div className="flex flex-col gap-4 mb-6">
            <button 
              onClick={handleDrawOne}
              className="w-full bg-black text-white h-14 rounded-none font-bold hover:bg-gray-800 transition-colors uppercase tracking-wider text-sm"
            >
              Draw One
            </button>
            <button 
              onClick={handleBuyWholeBox}
              className="w-full bg-white text-black border-2 border-black h-14 rounded-none font-bold hover:bg-gray-50 transition-colors uppercase tracking-wider text-sm"
            >
              Buy Whole Box
            </button>
          </div>
          
          <div className="text-center text-xs text-gray-500 mb-4">
            No duplicates if chosen from the SAME SET
          </div>
          <div className="text-center text-xs text-gray-500 underline cursor-pointer hover:text-black">
            How to Play
          </div>
        </div>
      </div>

      {/* Characters List */}
      <div className="mb-24 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex overflow-x-auto gap-6 pb-4 snap-x scrollbar-hide">
          {product.characters.map((char, idx) => (
            <div 
              key={char.id} 
              className="flex-shrink-0 w-24 flex flex-col items-center gap-3 cursor-pointer group snap-center"
              onClick={() => setSelectedCharacterIdx(idx)}
            >
              <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center p-2 group-hover:bg-gray-100 transition-colors">
                <img 
                  src={char.image} 
                  alt={char.name} 
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-md group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-[10px] text-center font-medium text-gray-600 group-hover:text-black transition-colors line-clamp-2">
                {char.name.replace(' MOMO', '')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Character Preview Modal */}
      <AnimatePresence>
        {selectedCharacterIdx !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3a3a3a]/95 backdrop-blur-sm"
          >
            <button 
              onClick={() => setSelectedCharacterIdx(null)}
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className="absolute top-12 text-white text-2xl font-bold tracking-wider">
              Pratonton Edisi
            </div>

            <button 
              onClick={(e) => { e.stopPropagation(); prevCharacter(); }}
              className="absolute left-8 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-none flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex flex-col items-center">
              <motion.div 
                key={selectedCharacterIdx}
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: -20 }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="w-64 h-64 md:w-96 md:h-96 relative mb-8"
              >
                <img 
                  src={product.characters[selectedCharacterIdx].image} 
                  alt={product.characters[selectedCharacterIdx].name}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
              
              <motion.div 
                key={`text-${selectedCharacterIdx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <h3 className="text-white text-xl font-bold mb-2">
                  {product.characters[selectedCharacterIdx].name.replace(' MOMO', '')}
                </h3>
                <div className="text-white/60 font-medium tracking-widest">
                  {selectedCharacterIdx + 1}/{product.characters.length}
                </div>
              </motion.div>
            </div>

            <button 
              onClick={(e) => { e.stopPropagation(); nextCharacter(); }}
              className="absolute right-8 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-none flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Box Selection Modal */}
      <AnimatePresence>
        {isBoxModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[#fdfbf7] w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="relative p-6 text-center border-b border-gray-200 bg-white">
                <button 
                  onClick={() => setIsBoxModalOpen(false)}
                  className="absolute right-6 top-6 text-gray-400 hover:text-black transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <h2 className="text-xl font-bold text-gray-900 mb-1">Box Status</h2>
                <p className="text-sm text-gray-500">No duplicates if chosen from the SAME SET</p>
              </div>

              {/* Grid */}
              <div className="p-8 overflow-y-auto bg-[#fdfbf7]">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Array.from({ length: boxCount }).map((_, idx) => {
                    const isSelected = selectedBoxes.includes(idx);
                    return (
                      <div 
                        key={idx}
                        onClick={() => toggleBoxSelection(idx)}
                        className={`relative aspect-[4/3] border-2 cursor-pointer transition-all duration-200 flex flex-col items-center justify-center ${
                          isSelected 
                            ? 'border-black bg-[#fffdf5]' 
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="absolute top-0 left-0 bg-black text-white text-xs font-bold px-3 py-1">
                          {idx + 1}
                        </div>
                        
                        <div className={`absolute top-3 right-3 w-5 h-5 rounded-full border flex items-center justify-center ${
                          isSelected ? 'border-black bg-black' : 'border-gray-300'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>

                        <span className={`text-sm font-medium ${isSelected ? 'text-black' : 'text-gray-500'}`}>
                          Select & Shake
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 bg-white border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    selectedBoxes.length === boxCount ? 'bg-black border-black' : 'border-gray-300 group-hover:border-gray-400'
                  }`}>
                    {selectedBoxes.length === boxCount && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <input 
                    type="checkbox" 
                    className="hidden"
                    checked={selectedBoxes.length === boxCount}
                    onChange={handleSelectAll}
                  />
                  <span className="text-sm font-medium text-gray-700">Select All</span>
                </label>

                <div className="flex items-center gap-6 w-full sm:w-auto">
                  <div className="text-sm">
                    <span className="text-gray-500 mr-2">Total</span>
                    <span className="text-red-600 font-bold text-lg">
                      RM{(product.price * 4.5 * selectedBoxes.length).toFixed(2)}
                    </span>
                  </div>
                  <button 
                    onClick={handleBuyNow}
                    disabled={selectedBoxes.length === 0}
                    className="flex-1 sm:flex-none bg-black text-white px-8 py-3 font-bold hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character Stories Section */}
      <section className="max-w-5xl mx-auto px-6 py-32 border-t border-gray-200 mt-24">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 tracking-wide">
            {product.name.split(' ')[0]} - {product.name}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 md:order-1">
            <div className="text-gray-700 leading-relaxed space-y-6 text-base md:text-[15px]">
              <p>
                In a world above the clouds, where stars are born and dreams take flight, 
                lives a group of celestial guardians.
              </p>
              <p>
                Every night, they gather stardust to weave into wishes for the children 
                sleeping below. This series captures these guardians in their 
                most magical moments, adorned in cosmic attire and carrying the hopes of 
                the universe.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 flex flex-col items-center">
            <div className="w-full max-w-sm aspect-square mb-8 relative">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl"
              />
            </div>
            <button className="px-10 py-2.5 border border-gray-300 rounded-full text-sm font-medium text-gray-500 hover:border-gray-400 hover:text-gray-900 transition-colors bg-white shadow-sm">
              Rotate View
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

