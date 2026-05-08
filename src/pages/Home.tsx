import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Lock } from 'lucide-react';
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
      name: 'SOUL OF NUSANTARA',
      title: 'Where Heritage Meets the Surreal.',
      desc: `Six figures shaped by the spirit of Malaysia — the whisper of the keris blade, the pulse of the gamelan, the silhouette of the wayang screen.\n\nEach is a guardian of a living tradition, cast in blind-box form. Discover which spirit chooses you.`,
      image: productsData[1]?.image || 'https://images.unsplash.com/photo-1596461404969-9ce20c718f1f?q=80&w=800&auto=format&fit=crop'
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
                  whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,1)', color: '#0a0a0a' }}
                  className="px-10 py-4 rounded-full font-semibold text-sm tracking-[0.2em] uppercase transition-colors border border-white/20 backdrop-blur-sm"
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

      {/* Marquee ticker */}
      <div className="bg-[#0a0a0a] overflow-hidden py-3.5 flex items-center select-none">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-7 px-7 text-[10px] font-bold tracking-[0.45em] uppercase text-[#85e0e0] shrink-0">
              KNOCK KNOCK
              <span className="w-1 h-1 rounded-full bg-[#85e0e0]/60 inline-block" />
              BLIND BOX COLLECTIBLES
              <span className="w-1 h-1 rounded-full bg-[#85e0e0]/60 inline-block" />
              MALAYSIAN HERITAGE
              <span className="w-1 h-1 rounded-full bg-[#85e0e0]/60 inline-block" />
              LIMITED EDITION
              <span className="w-1 h-1 rounded-full bg-[#85e0e0]/60 inline-block" />
              SECRET RARE
              <span className="w-1 h-1 rounded-full bg-[#85e0e0]/60 inline-block" />
            </span>
          ))}
        </div>
      </div>

      {/* Coming Soon Section */}
      <section className="layout-prose py-16 md:py-20">
        {/* Header row */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.3em] text-stone-500">
              On the horizon
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 md:text-[2.125rem]">
              COMING SOON
            </h2>
            <div className="mt-5 h-px w-14 bg-gradient-to-r from-stone-800 to-transparent" />
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-stone-500 md:text-right">
            Two new series in development.<br className="hidden md:block" />
            Drop details revealed closer to release.
          </p>
        </div>

        {/* Compact teaser rows */}
        <div className="space-y-3">
          {([
            {
              src: '/coming-soon-ip-1.png',
              series: 'Series 03',
              season: 'Q3 2025',
              desc: 'Rooted in the mythology of Peninsular Malaysia — six characters, three rarities.',
            },
            {
              src: '/coming-soon-ip-2.png',
              series: 'Series 04',
              season: 'Q4 2025',
              desc: 'A new chapter from the Nusantara universe, drawing from living traditions of the archipelago.',
            },
          ] as const).map((item) => (
            <div
              key={item.src}
              className="group flex items-center gap-5 rounded-2xl border border-stone-200/80 bg-white px-4 py-4 shadow-sm transition-colors hover:border-stone-300 md:px-5"
            >
              {/* Mystery thumbnail */}
              <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl bg-stone-100 md:h-20 md:w-20">
                <img
                  src={item.src}
                  alt={`${item.series} — coming soon`}
                  className="h-full w-full scale-110 object-cover opacity-35 blur-[3px]"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Lock className="h-5 w-5 text-stone-400" />
                </div>
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-stone-500">
                    {item.series}
                  </span>
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-stone-400">
                    {item.season}
                  </span>
                </div>
                <p className="text-[13px] leading-snug text-stone-500 line-clamp-2">{item.desc}</p>
              </div>

              {/* TBA badge */}
              <span className="hidden shrink-0 rounded-full border border-stone-200 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-stone-400 sm:block">
                Details TBA
              </span>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-stone-200/70 bg-stone-50 px-6 py-5 sm:flex-row">
          <p className="text-[13px] font-medium text-stone-600 text-center sm:text-left">
            While you wait — our current series are open for collection.
          </p>
          <Link
            to="/product"
            className="shrink-0 rounded-full bg-stone-900 px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-stone-700"
          >
            Browse series →
          </Link>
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

      {/* Malaysian Cultural Heritage section */}
      <section
        className="relative overflow-hidden bg-[#0c0c0a] py-20 md:py-28"
        style={{
          backgroundImage: [
            'repeating-linear-gradient(45deg, rgba(255,255,255,0.022) 0px, rgba(255,255,255,0.022) 1px, transparent 1px, transparent 50%)',
            'repeating-linear-gradient(-45deg, rgba(255,255,255,0.022) 0px, rgba(255,255,255,0.022) 1px, transparent 1px, transparent 50%)',
          ].join(', '),
          backgroundSize: '28px 28px',
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c0c0a]/80 via-transparent to-[#0c0c0a]/80" aria-hidden />
        <div className="layout-prose relative z-10">
          <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.55em] text-[#85e0e0]/55">
                Akar Budaya · Cultural Roots
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-[2.125rem]">
                Born from Malaysian Heritage
              </h2>
              <div className="mt-5 h-px w-12 bg-[#85e0e0]/40" />
              <p className="mt-4 max-w-lg text-[14px] leading-relaxed text-white/40">
                Every series we create is rooted in a living Malaysian tradition — ancient craftsmanship translated into collectible form for a new generation.
              </p>
            </div>
            <Link
              to="/about-us"
              className="shrink-0 text-[11px] font-bold uppercase tracking-[0.25em] text-[#85e0e0]/60 transition-colors hover:text-[#85e0e0]"
            >
              Our cultural story →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01',
                title: 'Keris',
                subtitle: 'The Sacred Blade',
                body: 'A UNESCO Intangible Cultural Heritage — the keris is the spirit-weapon of the Malay world, carried across generations as a symbol of identity and cosmic power.',
              },
              {
                num: '02',
                title: 'Batik',
                subtitle: 'National Craft',
                body: 'Malaysia\'s cloth art, recognised by UNESCO in 2009. Wax-resist patterns that tell stories of nature, royalty, and community — translated into every sculpt of the Embroidered Dream series.',
              },
              {
                num: '03',
                title: 'Wayang Kulit',
                subtitle: 'Shadows & Myth',
                body: 'The ancient shadow-puppet theatre of the Malay world. For a thousand years, masters of the dalang cast epics of gods and warriors onto a white screen by firelight.',
              },
              {
                num: '04',
                title: 'Nusantara',
                subtitle: 'The Living World',
                body: 'The Malay Archipelago — rainforests, sacred mountains, monsoon coasts, and legendary kingdoms. The spiritual universe that gives every KNOCK character its soul.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6"
              >
                <span className="mb-4 block text-[11px] font-bold tabular-nums text-[#85e0e0]/35">
                  {item.num}
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#85e0e0]/45 mb-1.5">
                  {item.subtitle}
                </p>
                <h3 className="font-display text-lg font-bold text-white mb-3">{item.title}</h3>
                <div className="mb-3 h-px w-7 bg-[#85e0e0]/25" />
                <p className="text-[12.5px] leading-[1.7] text-white/35">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Character Stories – CardSwap */}
      <section className="layout-prose max-w-6xl pb-20 pt-16 md:pb-28 md:pt-20">
        <div className="mb-8 flex items-end justify-between lg:mb-10">
          <div>
            <p className="font-eyebrow mb-2 text-[12px] font-medium uppercase tracking-[0.28em] text-stone-500">
              Our stories
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">
              The world of KNOCK
            </h2>
          </div>
          <Link
            to="/product"
            className="shrink-0 text-[12px] font-semibold text-stone-500 transition-colors hover:text-stone-900"
          >
            All series →
          </Link>
        </div>

        {/* No backdrop-blur — was the main source of animation jank */}
        <div
          ref={cardSwapWrapRef}
          className="relative w-full overflow-hidden rounded-[1.5rem] border border-stone-200/50 bg-white p-3 shadow-sm sm:p-4 md:rounded-[1.75rem] md:p-5"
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
            skewAmount={2}
            easing="elastic"
          >
            {stories.map((story, idx) => (
              <Card key={idx}>
                {/* Full-bleed magazine style */}
                <div className="relative h-full w-full overflow-hidden">
                  {/* Background image */}
                  <img
                    src={story.image}
                    alt={story.name}
                    className="absolute inset-0 h-full w-full object-cover"
                    draggable={false}
                  />
                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5" aria-hidden />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" aria-hidden />

                  {/* Ghost number — top right */}
                  <span className="absolute right-5 top-4 select-none font-display text-[5rem] font-black leading-none text-white/[0.06] md:text-[7rem]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  {/* Series label — top left */}
                  <span className="absolute left-5 top-5 text-[9px] font-bold uppercase tracking-[0.5em] text-[#85e0e0]/55 md:left-7">
                    Series · {String(idx + 1).padStart(2, '0')}
                  </span>

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 px-5 pb-5 pt-12 md:px-7 md:pb-7">
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.32em] text-[#85e0e0]/70">
                      {story.title}
                    </p>
                    <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-white md:text-2xl lg:text-[1.65rem]">
                      {story.name}
                    </h3>
                    <div className="my-3 h-px w-10 bg-[#85e0e0]/30" />
                    <p className="line-clamp-2 text-[12px] leading-relaxed text-white/45 md:text-[13px]">
                      {story.desc.split('\n\n')[0]}
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="text-[9px] font-bold uppercase tracking-[0.45em] text-white/20">
                        KNOCK Collection
                      </span>
                      <div className="h-px flex-1 bg-white/[0.07]" />
                    </div>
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

