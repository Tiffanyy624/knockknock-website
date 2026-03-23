import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { productsData } from '../data/products';
import { useStore } from '../store/useStore';
import { Lock, Sparkles } from 'lucide-react';

export default function Collection() {
  const collection = useStore((state) => state.collection);

  // Get all characters from all series
  const allCharacters = productsData.flatMap((series) => series.characters);
  
  const unlockedCount = collection.length;
  const totalCount = allCharacters.length;
  const progress = Math.round((unlockedCount / totalCount) * 100) || 0;

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4 flex items-center gap-4">
            My Collection <Sparkles className="w-8 h-8 text-pink-400" />
          </h1>
          <p className="text-gray-600">Your unlocked MOMO companions.</p>
        </div>
        
        <div className="glass-card px-6 py-4 rounded-3xl flex items-center gap-6 w-full md:w-auto">
          <div>
            <div className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">Progress</div>
            <div className="text-2xl font-bold text-gray-900">{unlockedCount} / {totalCount}</div>
          </div>
          <div className="w-full md:w-48 h-3 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-pink-400 to-purple-400"
            />
          </div>
          <div className="font-bold text-pink-500">{progress}%</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {allCharacters.map((char, index) => {
          const isUnlocked = collection.includes(char.id);

          return (
            <motion.div
              key={char.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`glass-card rounded-3xl p-4 text-center relative overflow-hidden transition-all duration-300 ${
                isUnlocked ? 'hover:-translate-y-2 hover:shadow-xl cursor-pointer' : 'opacity-70 grayscale'
              }`}
            >
              {isUnlocked ? (
                <Link to={`/character/${char.id}`} className="block h-full">
                  <div className="absolute top-3 right-3 z-10">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                      char.rarity === 'Secret' ? 'bg-gradient-to-r from-yellow-300 to-yellow-500 text-white shadow-md' :
                      char.rarity === 'Rare' ? 'bg-purple-100 text-purple-600' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {char.rarity}
                    </span>
                  </div>
                  
                  <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-gray-50">
                    <img
                      src={char.image}
                      alt={char.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-display font-bold text-gray-900">{char.name}</h3>
                </Link>
              ) : (
                <div className="h-full flex flex-col">
                  <div className="absolute top-3 right-3 z-10">
                    <Lock className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-gray-100 relative">
                    <img
                      src={char.silhouette}
                      alt="Locked"
                      className="w-full h-full object-cover opacity-50 blur-md"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-bold text-gray-300">?</span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-gray-400">Locked</h3>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
