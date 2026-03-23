import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { productsData } from '../data/products';
import { Search, Filter } from 'lucide-react';

export default function Shop() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Shop All Series
          </h1>
          <p className="text-gray-600">Find the perfect blind box to add to your collection.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search series..."
              className="w-full pl-12 pr-4 py-3 rounded-full glass-card border-white/50 focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all"
            />
          </div>
          <button className="p-3 rounded-full glass-card hover:bg-white/80 transition-colors">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {productsData.map((series, index) => (
          <motion.div
            key={series.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card rounded-3xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 flex flex-col"
          >
            <Link to={`/product/${series.id}`} className="flex-1">
              <div className="h-64 overflow-hidden relative">
                <img
                  src={series.image}
                  alt={series.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-pink-500 shadow-sm">
                  {series.characters.length} Figures
                </div>
              </div>
              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-display font-bold text-gray-900">{series.name}</h3>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">{series.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-bold text-2xl text-pink-500">${series.price}</span>
                  <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    Blind Box
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
