import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Character } from '../store/useStore';
import { Sparkles, X } from 'lucide-react';

interface UnboxingModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character | null;
}

export default function UnboxingModal({ isOpen, onClose, character }: UnboxingModalProps) {
  const [step, setStep] = useState<'box' | 'shaking' | 'reveal'>('box');

  useEffect(() => {
    if (isOpen) {
      setStep('box');
    }
  }, [isOpen]);

  const handleBoxClick = () => {
    if (step === 'box') {
      setStep('shaking');
      setTimeout(() => {
        setStep('reveal');
        triggerConfetti();
      }, 2000);
    }
  };

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FFD1DC', '#E6E6FA', '#AEC6CF', '#FDFD96']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FFD1DC', '#E6E6FA', '#AEC6CF', '#FDFD96']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  if (!isOpen || !character) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
      >
        <div className="relative w-full max-w-2xl mx-4">
          {step === 'reveal' && (
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 p-2 text-white hover:text-pink-200 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>
          )}

          <div className="flex flex-col items-center justify-center min-h-[500px]">
            {step !== 'reveal' ? (
              <motion.div
                className="cursor-pointer relative"
                onClick={handleBoxClick}
                animate={
                  step === 'shaking'
                    ? {
                        x: [-10, 10, -10, 10, -5, 5, 0],
                        y: [-5, 5, -5, 5, -2, 2, 0],
                        rotate: [-5, 5, -5, 5, 0],
                        scale: [1, 1.1, 1.15, 1.2, 1.2],
                      }
                    : {
                        y: [0, -10, 0],
                      }
                }
                transition={
                  step === 'shaking'
                    ? { duration: 2, ease: 'easeInOut' }
                    : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <div className="w-64 h-80 bg-gradient-to-br from-pink-300 to-purple-300 rounded-2xl shadow-2xl flex items-center justify-center relative overflow-hidden border-4 border-white/50">
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-sm" />
                  <Sparkles className="w-16 h-16 text-white animate-pulse" />
                  <div className="absolute bottom-8 text-white font-display font-bold text-xl tracking-wider">
                    TAP TO OPEN
                  </div>
                </div>
                {step === 'shaking' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, times: [0, 0.8, 1] }}
                    className="absolute inset-0 bg-white rounded-2xl blur-xl"
                  />
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.5, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
                className="glass-card p-8 rounded-3xl w-full text-center relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-pink-200/50 to-transparent" />
                
                <div className="relative z-10">
                  <div className="inline-block px-4 py-1 rounded-full text-sm font-bold tracking-wider mb-6 bg-white/50 text-pink-600 shadow-sm">
                    {character.rarity.toUpperCase()}
                  </div>
                  
                  <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-xl relative">
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">
                    {character.name}
                  </h2>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto">
                    {character.story}
                  </p>
                  
                  <button
                    onClick={onClose}
                    className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                  >
                    Add to Collection
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
