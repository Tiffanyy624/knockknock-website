import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] text-white pt-32 pb-12 overflow-hidden mt-24">
      {/* Massive Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none z-0">
        <span className="text-[28vw] font-logo font-black text-white/[0.03] whitespace-nowrap leading-none tracking-tighter">
          KNOCK
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-24">
          {/* Brand Column */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="mb-8">
              <span 
                className="font-logo text-4xl font-bold tracking-wide" 
                style={{ color: '#85e0e0' }}
              >
                KNOCKKNOCK
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm font-medium">
              Discover the joy of unboxing. Premium collectible toys designed to bring a smile to your face.
            </p>
          </div>
          
          {/* Links Columns */}
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-8">Shop Info</h4>
              <ul className="space-y-5 text-sm text-gray-400 font-medium">
                <li><Link to="#" className="hover:text-white transition-colors">All Products</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">New Arrivals</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Exclusive Series</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Restocks</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-8">Policy</h4>
              <ul className="space-y-5 text-sm text-gray-400 font-medium">
                <li><Link to="#" className="hover:text-white transition-colors">Shipping Policy</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Return & Refund</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-8">Contact</h4>
              <ul className="space-y-5 text-sm text-gray-400 font-medium">
                <li><a href="mailto:hello@knocktoys.com" className="hover:text-white transition-colors">hello@knocktoys.com</a></li>
                <li><a href="tel:+15551234567" className="hover:text-white transition-colors">+1 (555) 123-4567</a></li>
                <li className="pt-2 flex gap-4">
                  {/* Social Icons */}
                  <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800/50 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} KNOCK Collectibles. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms</Link>
            <Link to="#" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
