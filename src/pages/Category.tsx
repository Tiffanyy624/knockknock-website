import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, KeyRound, Smartphone } from 'lucide-react';

const categories = [
  {
    id: 'product',
    href: '/product',
    title: 'Product',
    tagline: 'Blind box & art dolls',
    blurb: 'Shop all series, editions, and drops in one place.',
    icon: Sparkles,
    accentBar: 'bg-gradient-to-b from-[#5ecfcf] to-[#85e0e0]',
    hoverGlow: 'group-hover:shadow-[0_0_60px_-8px_rgba(94,207,207,0.4)]',
  },
  {
    id: 'keychain',
    href: '/category/keychain',
    title: 'Keychains',
    tagline: 'Carry-along charms',
    blurb: 'Mini sculptures and metal details for everyday carry.',
    icon: KeyRound,
    accentBar: 'bg-gradient-to-b from-stone-400/80 to-[#85e0e0]/90',
    hoverGlow: 'group-hover:shadow-[0_0_50px_-10px_rgba(100,116,139,0.22)]',
  },
  {
    id: 'phone-case',
    href: '/category/phone-case',
    title: 'Phone Cases',
    tagline: 'Protection & style',
    blurb: 'Slim fits, durable shells, and artwork you want to show.',
    icon: Smartphone,
    accentBar: 'bg-gradient-to-b from-stone-400/70 to-[#a8d4d4]/80',
    hoverGlow: 'group-hover:shadow-[0_0_50px_-10px_rgba(120,150,150,0.28)]',
  },
] as const;

export default function Category() {
  return (
    <div className="relative min-h-screen overflow-hidden pt-28 pb-28 md:pb-32">
      <div className="pointer-events-none absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-stone-300/70 to-transparent" />

      <div className="layout-prose relative max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center md:mb-20"
        >
          <p className="font-eyebrow mb-3 text-[13px] font-medium uppercase tracking-[0.32em] text-stone-500">
            Collections
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-900 md:text-5xl lg:text-[3.1rem]">
            Categories
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-[1.75] text-stone-600">
            Sculpts, charms, and cases—three ways into the same world.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6 lg:gap-7">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06 * index, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to={cat.href}
                  className={`group relative flex min-h-[280px] sm:min-h-[340px] md:min-h-[400px] flex-col overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/60 shadow-[0_2px_40px_-12px_rgba(15,23,42,0.1)] backdrop-blur-xl transition-all duration-500 lg:min-h-[430px] ${cat.hoverGlow} hover:-translate-y-1 hover:border-[#85e0e0]/28`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-stone-100/30 opacity-90" />
                  <div className="pointer-events-none absolute -right-8 top-10 h-36 w-36 rounded-full bg-[#85e0e0]/12 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex flex-1 flex-col p-7 md:p-8">
                    <div className="flex items-start gap-4">
                      <div className={`h-[48px] w-1 shrink-0 rounded-full ${cat.accentBar}`} aria-hidden />
                      <div className="min-w-0 flex-1 pt-0.5">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-stone-200/90 bg-white/95 text-stone-700 shadow-sm transition-transform duration-500 group-hover:scale-[1.04] group-hover:border-[#85e0e0]/45 group-hover:text-[#3d9a9a]">
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <h2 className="mt-5 font-display text-xl font-semibold tracking-tight text-stone-900 md:text-[1.35rem]">
                          {cat.title}
                        </h2>
                        <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                          {cat.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 flex-1 text-[14px] leading-[1.75] text-stone-600">{cat.blurb}</p>

                    <div className="mt-8 flex items-center justify-between border-t border-stone-200/70 pt-5 text-sm font-semibold text-stone-800">
                      <span className="transition-colors group-hover:text-[#2d7a7a]">
                        {cat.id === 'product' ? 'View products' : 'Explore'}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#85e0e0] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
