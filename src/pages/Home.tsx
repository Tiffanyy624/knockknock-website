import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Placeholder from '../components/Placeholder';
import { productsData } from '../data/products';

const BANNER_SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=1920&auto=format&fit=crop',
    title: 'THE STARRY WISH',
    subtitle: 'MOMO SERIES VOL. 1',
    color: '#85e0e0'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1596461404969-9ce20c718f1f?q=80&w=1920&auto=format&fit=crop',
    title: 'FOREST WHISPERS',
    subtitle: 'LUMI SERIES VOL. 2',
    color: '#a3e635'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1580483561955-4422e5192004?q=80&w=1920&auto=format&fit=crop',
    title: 'URBAN DREAMERS',
    subtitle: 'KIKO SERIES VOL. 1',
    color: '#f43f5e'
  }
];

export default function Home() {
  const [activeStory, setActiveStory] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  
  const stories = [
    {
      name: 'MOMO',
      title: 'Starry Wish Series',
      desc: `"Once upon a time, high above the misty peaks of Mount Ledang, lived a magical Princess. She was so enchanting that even the powerful Sultan wanted to marry her!\n\nBut she loved her freedom and her forest friends way too much. To stay in her beloved jungle, she asked for impossible gifts—like seven trays of mosquito hearts and a bridge made of pure gold! Now, she remains the eternal, shy guardian of the mountain, hiding among the glowing ferns and watching over the world with her starry crown."`,
      image: productsData[0]?.image || 'https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=800&auto=format&fit=crop'
    },
    {
      name: 'LUMI',
      title: 'Forest Whispers Series',
      desc: `"Deep in the enchanted woods, these little spirits guard the ancient trees and glowing mushrooms. They are the silent protectors of nature's deepest secrets.\n\nLegend says that if you leave a shiny coin on a mossy stump, a Lumi might leave you a rare forest gem in return. But be careful, they are mischievous and love to play hide and seek with weary travelers!"`,
      image: productsData[1]?.image || 'https://images.unsplash.com/photo-1596461404969-9ce20c718f1f?q=80&w=800&auto=format&fit=crop'
    },
    {
      name: 'KIKO',
      title: 'Urban Dreamers Series',
      desc: `"City kids with big dreams. Streetwear meets collectible art in this highly anticipated series. Each Kiko represents a different facet of urban youth culture.\n\nFrom graffiti artists to underground DJs, they roam the neon-lit streets after dark, turning the concrete jungle into their own personal playground and canvas."`,
      image: productsData[2]?.image || 'https://images.unsplash.com/photo-1580483561955-4422e5192004?q=80&w=800&auto=format&fit=crop'
    }
  ];

  // Auto-play banner
  useEffect(() => {
    if (isHovering) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [isHovering]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  };

  return (
    <div className="min-h-screen pt-20 pb-0">
      {/* Hero Banner Carousel */}
      <section 
        className="relative w-full h-[60vh] md:h-[80vh] bg-[#0a0a0a] overflow-hidden group"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={BANNER_SLIDES[currentSlide].image} 
                alt={BANNER_SLIDES[currentSlide].title}
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-sm md:text-base font-bold tracking-[0.3em] text-white/80 uppercase mb-4"
                style={{ color: BANNER_SLIDES[currentSlide].color }}
              >
                {BANNER_SLIDES[currentSlide].subtitle}
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight mb-8"
              >
                {BANNER_SLIDES[currentSlide].title}
              </motion.h1>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="px-8 py-4 bg-white text-black rounded-full font-bold text-sm tracking-widest uppercase hover:bg-gray-100 transition-colors shadow-xl"
              >
                Shop Now
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-black text-white z-20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:text-black text-white z-20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        
        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {BANNER_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                currentSlide === idx ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold tracking-tight text-gray-900">COMING SOON</h2>
          <div className="w-12 h-1 bg-black mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="group cursor-pointer">
              <div className="mb-4 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">Launch 10.24</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                <Placeholder text="IP Poster Placeholder" className="rounded-none border-none transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Knock Now Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold tracking-tight text-gray-900">KNOCK NOW!</h2>
              <div className="w-12 h-1 bg-black mt-6" />
            </div>
            <Link to="/product" className="text-sm font-semibold text-gray-500 hover:text-black transition-colors">
              View All Series →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {productsData.slice(0, 4).map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group block">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow bg-white p-4">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <h3 className="font-display font-bold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
                <p className="text-sm text-gray-500">Blind Box Collection</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Character Stories Section */}
      <section className="max-w-5xl mx-auto px-6 py-32">
        <motion.div 
          key={activeStory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 tracking-wide">
              {stories[activeStory].name} - {stories[activeStory].title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            <div className="order-2 md:order-1">
              <div className="text-gray-700 leading-relaxed space-y-6 text-base md:text-[15px]">
                {stories[activeStory].desc.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2 flex flex-col items-center">
              <div className="w-full max-w-sm aspect-square mb-8 relative">
                <img 
                  src={stories[activeStory].image} 
                  alt={stories[activeStory].name}
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl"
                />
              </div>
              <button className="px-10 py-2.5 border border-gray-300 rounded-full text-sm font-medium text-gray-500 hover:border-gray-400 hover:text-gray-900 transition-colors bg-white shadow-sm">
                Rotate View
              </button>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {stories.map((story, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStory(idx)}
              className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeStory === idx 
                  ? 'bg-black text-white shadow-md' 
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {story.name}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

