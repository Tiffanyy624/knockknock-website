import { useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useStore } from '../store/useStore';
import { syncUnboxToGlobal } from '../lib/adminService';
import { useProducts } from '../hooks/useProducts';
import { motion, AnimatePresence } from 'motion/react';
import { PackageOpen, Sparkles, X } from 'lucide-react';

export default function Unboxing() {
  const products = useProducts();
  const { orders, unboxItem, showToast } = useStore();
  
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [unboxingState, setUnboxingState] = useState<'idle' | 'shaking' | 'opening' | 'revealed'>('idle');
  const [revealedCharacter, setRevealedCharacter] = useState<any>(null);

  // Filter orders that are ready to unbox
  const toUnbox = orders.filter(order => order.status === 'to-unbox');
  const unboxed = orders.filter(order => order.status === 'unboxed');

  const handleStartUnbox = (orderId: string, seriesId: string) => {
    setActiveOrderId(orderId);
    setUnboxingState('shaking');
    
    const series = products.find(p => p.id === seriesId);
    if (!series) return;

    // Simulate random pull
    const rand = Math.random();
    let selectedChar;
    const secrets = series.characters.filter(c => c.rarity === 'Secret');
    const rares = series.characters.filter(c => c.rarity === 'Rare');
    const commons = series.characters.filter(c => c.rarity === 'Common');

    if (rand > 0.95 && secrets.length > 0) {
      selectedChar = secrets[Math.floor(Math.random() * secrets.length)];
    } else if (rand > 0.7 && rares.length > 0) {
      selectedChar = rares[Math.floor(Math.random() * rares.length)];
    } else {
      selectedChar = commons[Math.floor(Math.random() * commons.length)];
    }

    setRevealedCharacter(selectedChar);

    // Animation sequence
    setTimeout(() => {
      setUnboxingState('opening');
      setTimeout(() => {
        setUnboxingState('revealed');
        unboxItem(orderId, selectedChar.id);
        syncUnboxToGlobal(orderId, selectedChar.id);
        showToast(`You got ${selectedChar.name}! (${selectedChar.rarity})`, selectedChar.rarity === 'Secret' ? 'success' : 'info');
        if (selectedChar.rarity !== 'Common') {
          setTimeout(() => {
            confetti({
              particleCount: selectedChar.rarity === 'Secret' ? 200 : 100,
              spread: selectedChar.rarity === 'Secret' ? 120 : 80,
              origin: { y: 0.5 },
              colors: selectedChar.rarity === 'Secret'
                ? ['#a855f7', '#ec4899', '#fbbf24', '#ffffff']
                : ['#85e0e0', '#fbbf24', '#ffffff'],
            });
          }, 400);
        }
      }, 1500);
    }, 2000);
  };

  const handleClose = () => {
    setUnboxingState('idle');
    setActiveOrderId(null);
    setRevealedCharacter(null);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4">
            UNBOXING ROOM
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Your recent purchases are waiting to be opened. Discover which character is hiding inside!
          </p>
          <div className="w-12 h-1 bg-[#85e0e0] mx-auto mt-8" />
        </div>

        {toUnbox.length === 0 && unboxed.length === 0 ? (
          <div className="text-center py-24 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
            <PackageOpen className="w-16 h-16 text-gray-600 mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-4">No boxes to open</h2>
            <p className="text-gray-400 mb-8">Head to the shop to get some blind boxes!</p>
            <Link to="/product" className="inline-block bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-colors">
              Go to Shop
            </Link>
          </div>
        ) : (
          <div className="space-y-16">
            {/* Ready to Unbox */}
            {toUnbox.length > 0 && (
              <section>
                <h2 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-[#85e0e0]" />
                  Ready to Unbox ({toUnbox.length})
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {toUnbox.map((order) => {
                    const series = products.find(p => p.id === order.seriesId);
                    if (!series) return null;
                    
                    return (
                      <motion.div 
                        key={order.id}
                        whileHover={{ y: -10 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer group"
                        onClick={() => handleStartUnbox(order.id, order.seriesId)}
                      >
                        <div className="w-32 h-32 mb-6 relative">
                          <img src={series.image} alt={series.name} className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
                        </div>
                        <h3 className="font-bold text-sm mb-1">{series.name}</h3>
                        <p className="text-xs text-gray-500 mb-6">Order #{order.id.toUpperCase()}</p>
                        <button className="w-full py-3 bg-[#85e0e0] text-black font-bold text-sm rounded-full hover:bg-white transition-colors">
                          OPEN NOW
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Previously Unboxed */}
            {unboxed.length > 0 && (
              <section>
                <h2 className="text-2xl font-display font-bold mb-8 text-gray-500">
                  Previously Unboxed ({unboxed.length})
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 opacity-70">
                  {unboxed.map((order) => {
                    const series = products.find(p => p.id === order.seriesId);
                    const character = series?.characters.find(c => c.id === order.characterId);
                    if (!series || !character) return null;
                    
                    return (
                      <div key={order.id} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center text-center">
                        <div className="w-20 h-20 mb-3">
                          <img src={character.image} alt={character.name} className="w-full h-full object-contain drop-shadow-lg" />
                        </div>
                        <h3 className="font-bold text-xs mb-1 line-clamp-1">{character.name}</h3>
                        <p className="text-[10px] text-gray-500">{series.name}</p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Unboxing Animation Modal */}
      <AnimatePresence>
        {unboxingState !== 'idle' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/95 backdrop-blur-xl"
          >
            {/* Close Button (only visible when revealed) */}
            {unboxingState === 'revealed' && (
              <button 
                onClick={handleClose}
                className="absolute top-8 right-8 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white z-50"
              >
                <X className="w-6 h-6" />
              </button>
            )}

            {/* Shaking Box */}
            {(unboxingState === 'shaking' || unboxingState === 'opening') && (
              <motion.div
                animate={
                  unboxingState === 'shaking' 
                    ? { 
                        rotate: [0, -10, 10, -10, 10, 0],
                        scale: [1, 1.1, 1.1, 1.1, 1.1, 1],
                      } 
                    : {
                        scale: [1.1, 0],
                        opacity: [1, 0],
                        rotate: 180
                      }
                }
                transition={
                  unboxingState === 'shaking'
                    ? { duration: 0.5, repeat: Infinity, repeatType: "reverse" }
                    : { duration: 0.8, ease: "easeInOut" }
                }
                className="relative"
              >
                <PackageOpen className="w-48 h-48 text-[#85e0e0] drop-shadow-[0_0_30px_rgba(133,224,224,0.5)]" />
                
                {/* Light bursts during opening */}
                {unboxingState === 'opening' && (
                  <motion.div
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 5, opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 bg-white rounded-full blur-3xl mix-blend-overlay"
                  />
                )}
              </motion.div>
            )}

            {/* Revealed Card */}
            {unboxingState === 'revealed' && revealedCharacter && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0, rotateY: 180 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{ type: "spring", damping: 15, stiffness: 100, duration: 1 }}
                className="relative perspective-1000"
              >
                {/* Premium Card Design */}
                <div 
                  className="w-80 sm:w-96 aspect-[2.5/3.5] rounded-3xl p-1 relative overflow-hidden group"
                  style={{
                    background: `linear-gradient(135deg, ${revealedCharacter.color}40, transparent, ${revealedCharacter.color}80)`
                  }}
                >
                  {/* Holographic foil effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity duration-700 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:250%_250%] animate-shimmer pointer-events-none" />
                  
                  <div className="absolute inset-[2px] bg-[#111] rounded-[22px] overflow-hidden flex flex-col">
                    {/* Rarity Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase shadow-lg backdrop-blur-md border ${
                        revealedCharacter.rarity === 'Secret' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-white/20' :
                        revealedCharacter.rarity === 'Rare' ? 'bg-gradient-to-r from-amber-200 to-yellow-400 text-black border-yellow-200/50' :
                        'bg-white/10 text-white border-white/10'
                      }`}>
                        {revealedCharacter.rarity}
                      </span>
                    </div>

                    {/* Image Area */}
                    <div className="flex-1 relative flex items-center justify-center p-8 bg-gradient-to-b from-transparent to-black/50">
                      <motion.img 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        src={revealedCharacter.image} 
                        alt={revealedCharacter.name} 
                        className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]" 
                      />
                      
                      {/* Glow behind character */}
                      <div 
                        className="absolute inset-0 opacity-20 blur-3xl -z-10"
                        style={{ backgroundColor: revealedCharacter.color }}
                      />
                    </div>

                    {/* Info Area */}
                    <div className="p-6 bg-black/80 backdrop-blur-md border-t border-white/10">
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.5 }}
                      >
                        <h3 className="text-3xl font-display font-black text-white mb-2 tracking-tight">
                          {revealedCharacter.name}
                        </h3>
                        <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                          {revealedCharacter.story}
                        </p>
                        <div className="flex gap-3 mt-4">
                          <Link
                            to="/collection"
                            onClick={handleClose}
                            className="flex-1 py-2.5 bg-[#85e0e0] text-black text-xs font-bold rounded-full text-center hover:bg-[#6bd6d6] transition-colors"
                          >
                            View Collection
                          </Link>
                          {toUnbox.length > 0 && (
                            <button
                              onClick={handleClose}
                              className="flex-1 py-2.5 bg-white/10 text-white text-xs font-bold rounded-full hover:bg-white/20 transition-colors"
                            >
                              Unbox Another
                            </button>
                          )}
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Confetti / Glow effects */}
                <div 
                  className="absolute -inset-20 blur-3xl opacity-20 -z-10 rounded-full"
                  style={{ backgroundColor: revealedCharacter.color }}
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
