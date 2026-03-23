import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { productsData } from '../data/products';
import { useStore } from '../store/useStore';
import Character3D from '../components/Character3D';
import { ChevronLeft, Lock, BookOpen } from 'lucide-react';

export default function CharacterDetail() {
  const { id } = useParams<{ id: string }>();
  const collection = useStore((state) => state.collection);
  
  // Find character across all series
  let character = null;
  let seriesName = '';
  
  for (const series of productsData) {
    const found = series.characters.find(c => c.id === id);
    if (found) {
      character = found;
      seriesName = series.name;
      break;
    }
  }

  if (!character) {
    return <div className="min-h-screen flex items-center justify-center">Character not found</div>;
  }

  const isUnlocked = collection.includes(character.id);

  if (!isUnlocked) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center">
        <div className="glass-card p-12 rounded-[3rem] max-w-lg w-full relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 opacity-50" />
           <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <Lock className="w-10 h-10 text-gray-400" />
              </div>
              <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">Character Locked</h1>
              <p className="text-gray-600 mb-8">
                You haven't unboxed this character yet. Keep opening {seriesName} blind boxes to find them!
              </p>
              <Link
                to={`/product/${character.seriesId}`}
                className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                Buy Blind Box
              </Link>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Link to="/collection" className="inline-flex items-center gap-2 text-gray-500 hover:text-pink-500 transition-colors mb-8 font-medium">
        <ChevronLeft className="w-5 h-5" /> Back to Collection
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* 3D Viewer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-[3rem] p-4 relative h-[500px] lg:h-[700px] overflow-hidden flex flex-col"
          style={{ backgroundColor: `${character.color}20` }} // 20 is hex for 12% opacity
        >
          <div className="absolute top-6 left-6 z-10">
            <span className={`px-4 py-2 rounded-full text-sm font-bold tracking-wider shadow-sm ${
              character.rarity === 'Secret' ? 'bg-gradient-to-r from-yellow-300 to-yellow-500 text-white' :
              character.rarity === 'Rare' ? 'bg-purple-100 text-purple-600' :
              'bg-white/80 text-gray-600'
            }`}>
              {character.rarity.toUpperCase()}
            </span>
          </div>
          <div className="flex-1 w-full h-full rounded-[2.5rem] overflow-hidden">
             <Character3D color={character.color} />
          </div>
        </motion.div>

        {/* Character Story */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="text-sm font-bold text-pink-500 tracking-wider uppercase mb-2">
            {seriesName}
          </div>
          <h1 className="text-4xl lg:text-6xl font-display font-bold text-gray-900 mb-8 leading-tight">
            {character.name}
          </h1>
          
          <div className="glass-card rounded-3xl p-8 relative overflow-hidden border border-white/50">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-pink-200 to-transparent opacity-30 rounded-bl-full" />
            
            <h3 className="font-display font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-pink-400" />
              The Story
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed relative z-10">
              {character.story}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="text-sm text-gray-500 mb-1 font-semibold uppercase tracking-wider">Color Theme</div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-6 h-6 rounded-full shadow-inner" style={{ backgroundColor: character.color }} />
                <span className="font-bold text-gray-800">{character.color}</span>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="text-sm text-gray-500 mb-1 font-semibold uppercase tracking-wider">Series ID</div>
              <div className="font-bold text-gray-800">{character.id.split('-')[0].toUpperCase()}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
