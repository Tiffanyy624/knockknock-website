import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { productsData } from '../data/products';
import CardSwap, { Card } from '../components/CardSwap';

const BANNER_SLIDES = [
  {
    id: 1,
    image: '/banner-hero.png',
    title: 'EMBROIDERED DREAM',
    subtitle: 'SERIES VOL. 1',
    color: '#85e0e0',
    link: `/product/${productsData[0]?.id || 's1-starry-wish'}`
  },
  {
    id: 2,
    image: '/banner-hero2.png',
    title: 'EMBROIDERED DREAM',
    subtitle: 'SERIES VOL. 1',
    color: '#85e0e0',
    link: `/product/${productsData[0]?.id || 's1-starry-wish'}`
  },
  {
    id: 3,
    image: '/banner-home-3.png',
    title: 'SOUL OF NUSANTARA',
    subtitle: 'SERIES VOL. 2',
    color: '#85e0e0',
    link: `/product/${productsData[1]?.id || 's2-rainforest'}`
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [zoomPosterId, setZoomPosterId] = useState<string | null>(null);
  const posterZoomTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const cardSwapWrapRef = useRef<HTMLDivElement>(null);
  const [cardSwapSize, setCardSwapSize] = useState({ w: 700, h: 360 });
  const CARD_STACK_V = 52;
  const CARD_STACK_X = 48;

  useEffect(() => {
    return () => {
      posterZoomTimers.current.forEach(clearTimeout);
      posterZoomTimers.current.clear();
    };
  }, []);

  useLayoutEffect(() => {
    const el = cardSwapWrapRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const measure = (cw: number) => {
      const w = Math.min(Math.max(280, cw), 920);
      const h = Math.round(w * (360 / 720));
      setCardSwapSize({ w, h });
    };

    const ro = new ResizeObserver((entries) => {
      const cr = entries[0]?.contentRect;
      if (!cr) return;
      measure(cr.width);
    });
    ro.observe(el);
    measure(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);

  const handlePosterEnter = (id: string) => {
    const prev = posterZoomTimers.current.get(id);
    if (prev) clearTimeout(prev);
    const t = setTimeout(() => setZoomPosterId(id), 650);
    posterZoomTimers.current.set(id, t);
  };

  const handlePosterLeave = (id: string) => {
    const t = posterZoomTimers.current.get(id);
    if (t) clearTimeout(t);
    posterZoomTimers.current.delete(id);
    setZoomPosterId((cur) => (cur === id ? null : cur));
  };
  
  const stories = [
    {
      name: 'EMBROIDERED DREAM',
      title: 'Welcome to the Gallery of the Embroidered Dream.',
      desc: `Four silent guardians of the soul.\nCrafted at the intersection of ancient heritage and modern surrealism.\nEvery texture is a memory; every thread is a dream.\n\nEnter the sanctuary. Discover your secret.`,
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
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex items-end justify-start pb-20 pl-12 md:pb-28 md:pl-20">
              <Link to={BANNER_SLIDES[currentSlide].link}>
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="px-10 py-4 rounded-full font-semibold text-sm tracking-[0.2em] uppercase transition-all hover:scale-105 border border-white/20 backdrop-blur-sm"
                  style={{ backgroundColor: 'rgba(30, 30, 30, 0.7)', color: '#d4d4d4' }}
                >
                  KNOCK NOW
                </motion.button>
              </Link>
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
      <section className="layout-prose py-20 md:py-24">
        <div className="mb-12 text-center md:mb-14">
          <p className="font-eyebrow mb-2 text-[12px] font-medium uppercase tracking-[0.3em] text-stone-500">
            On the horizon
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 md:text-[2.125rem]">
            COMING SOON
          </h2>
          <div className="mx-auto mt-5 h-px w-14 bg-gradient-to-r from-transparent via-stone-800 to-transparent" />
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-stone-600">
            Drops, collabs, and limited prints—stay close so you do not miss a release window.
          </p>
        </div>

        <div className="mx-auto flex flex-wrap justify-center gap-6 md:gap-8">
          {(['/coming-soon-ip-1.png', '/coming-soon-ip-2.png'] as const).map((posterSrc) => (
            <div key={posterSrc} className="group w-44 cursor-pointer sm:w-48 md:w-52">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-white/60 bg-white/50 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-shadow group-hover:shadow-md">
                <img
                  src={posterSrc}
                  alt="Coming soon series artwork"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Knock Now Section */}
      <section className="border-y border-stone-200/65 bg-[color-mix(in_srgb,white_52%,transparent)] py-16 backdrop-blur-md md:py-20">
        <div className="layout-prose">
          <div className="mb-10 flex flex-col items-start gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-eyebrow mb-2 text-[12px] font-medium uppercase tracking-[0.3em] text-stone-500">
                In stock
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 md:text-[2.125rem]">
                KNOCK NOW!
              </h2>
              <div className="mt-5 h-px w-14 bg-stone-800/85" />
              <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
                Jump into a series—galleries, lore, and the 3D viewer live on each product page.
              </p>
            </div>
            <Link
              to="/product"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-stone-700 transition-colors hover:text-stone-950"
            >
              View all series <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="relative grid grid-cols-2 items-start gap-4 md:grid-cols-4 md:gap-6">
            {productsData.slice(0, 4).map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}#product-3d-viewer`}
                className={`group block relative ${zoomPosterId === product.id ? 'z-40' : 'z-0'}`}
              >
                <div
                  className={`aspect-square rounded-2xl mb-3 border border-white/50 bg-white/70 p-3 cursor-zoom-in backdrop-blur-sm transition-[box-shadow,transform] duration-300 ease-out md:mb-4 md:p-4 ${
                    zoomPosterId === product.id
                      ? 'overflow-visible shadow-2xl ring-1 ring-black/[0.06]'
                      : 'overflow-hidden shadow-sm group-hover:shadow-md'
                  }`}
                  onMouseEnter={() => handlePosterEnter(product.id)}
                  onMouseLeave={() => handlePosterLeave(product.id)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full object-contain origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                      zoomPosterId === product.id
                        ? 'scale-[1.85] mix-blend-normal drop-shadow-md'
                        : 'scale-100 mix-blend-multiply'
                    }`}
                  />
                </div>
                <h3 className="font-display font-semibold text-stone-900 mb-0.5 line-clamp-2 text-[13px] leading-snug md:text-[15px]">
                  {product.name}
                </h3>
                
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Character Stories – CardSwap */}
      <section className="layout-prose max-w-6xl pb-20 pt-16 md:pb-28 md:pt-20">
        <div className="mb-8 flex flex-col gap-8 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-xl text-center lg:text-left">
            <p className="font-eyebrow mb-2 text-[12px] font-medium uppercase tracking-[0.28em] text-stone-500">
              Our stories
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">
              Discover the world of KNOCK
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-stone-600 lg:mx-0">
              A living stack of worlds—peek the line behind the line, then tap the top card to skip ahead.
            </p>
          </div>
          <p className="flex items-center justify-center gap-2 text-center text-[12px] font-medium tracking-wide text-stone-500 lg:justify-end lg:text-right">
            <Sparkles className="h-4 w-4 shrink-0 text-[#5ecfcf]" strokeWidth={1.75} />
            <span>
              Auto-advances · pauses on hover · click the front card to jump
            </span>
          </p>
        </div>

        <div
          ref={cardSwapWrapRef}
          className="relative w-full rounded-[1.5rem] border border-stone-200/60 bg-[color-mix(in_srgb,white_40%,transparent)] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-sm sm:p-4 md:rounded-[1.75rem] md:p-5"
          style={{
            minHeight: cardSwapSize.h + (stories.length - 1) * CARD_STACK_V + 64,
          }}
        >
          <CardSwap
            width={cardSwapSize.w}
            height={cardSwapSize.h}
            cardDistance={CARD_STACK_X}
            verticalDistance={CARD_STACK_V}
            delay={5200}
            pauseOnHover
            skewAmount={3}
            easing="elastic"
          >
            {stories.map((story, idx) => (
              <Card key={idx}>
                <div className="flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-stone-50 via-white to-[#eef8f8] md:flex-row">
                  <div className="relative h-44 shrink-0 md:h-full md:w-[44%]">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="absolute inset-0 h-full w-full object-cover"
                      draggable={false}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-stone-900/35 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#f7fafa]"
                      aria-hidden
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-black/15 to-transparent md:hidden"
                      aria-hidden
                    />
                  </div>

                  <div className="relative z-10 flex flex-1 flex-col justify-center px-5 py-5 md:w-[56%] md:px-7 md:py-8 lg:px-10">
                    <span className="mb-2 inline-flex w-fit rounded-full border border-stone-200/80 bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                      Story {idx + 1}
                    </span>
                    <h3 className="text-xl font-semibold leading-[1.15] tracking-tight text-stone-900 md:text-2xl lg:text-[1.65rem]">
                      {story.name}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-snug text-stone-500 md:text-base">
                      {story.title}
                    </p>
                    <div className="mb-3 mt-3 h-px w-12 bg-gradient-to-r from-[#5ecfcf] to-[#85e0e0]" />
                    <p className="line-clamp-[5] text-[13px] leading-[1.7] text-stone-600 md:line-clamp-4 md:text-[14px]">
                      {story.desc.split('\n\n')[0]}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </CardSwap>
        </div>
      </section>
    </div>
  );
}

