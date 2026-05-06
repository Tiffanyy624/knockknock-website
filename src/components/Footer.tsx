import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t border-white/10 bg-[#0b0b0b] pt-16 pb-10 text-white">
      <div className="layout-prose">
        <div className="mb-12 flex flex-col items-start justify-between gap-12 md:flex-row">
          <div className="shrink-0">
            <span className="font-logo text-2xl font-bold tracking-wide" style={{ color: '#85e0e0' }}>
              KNOCKKNOCK
            </span>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.7] text-stone-400">
              Premium collectible art toys inspired by heritage and imagination.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-10 text-[13px]">
            <div>
              <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-stone-500">
                Shop
              </h4>
              <ul className="space-y-2.5 text-stone-400">
                <li><Link to="/product" className="transition-colors hover:text-white">All Products</Link></li>
                <li><Link to="#" className="transition-colors hover:text-white">New Arrivals</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-stone-500">
                Policy
              </h4>
              <ul className="space-y-2.5 text-stone-400">
                <li><Link to="#" className="transition-colors hover:text-white">Shipping</Link></li>
                <li><Link to="#" className="transition-colors hover:text-white">Returns</Link></li>
                <li><Link to="#" className="transition-colors hover:text-white">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-stone-500">
                Connect
              </h4>
              <ul className="space-y-2.5 text-stone-400">
                <li><a href="mailto:hello@knocktoys.com" className="transition-colors hover:text-white">hello@knocktoys.com</a></li>
                <li className="flex gap-3 pt-1">
                  <a href="#" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-stone-500 hover:bg-[#85e0e0] hover:border-[#85e0e0] hover:text-black transition-all">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-stone-500 hover:bg-[#85e0e0] hover:border-[#85e0e0] hover:text-black transition-all">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-[11px] text-stone-500 md:flex-row">
          <p>© {new Date().getFullYear()} KNOCKKNOCK. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link to="#" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
