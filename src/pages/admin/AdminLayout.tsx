import { Navigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { LayoutDashboard, Package, Box, Gem, LogOut, ShieldCheck } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { auth } from '../../firebaseApp';
import AdminDashboard from './AdminDashboard';
import AdminOrders from './AdminOrders';
import AdminProducts from './AdminProducts';
import AdminAccessories from './AdminAccessories';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/admin/orders', label: 'Orders', icon: Package, exact: false },
  { to: '/admin/products', label: 'Products', icon: Box, exact: false },
  { to: '/admin/accessories', label: 'Accessories', icon: Gem, exact: false },
];

export default function AdminLayout() {
  const user = useStore((s) => s.user);
  const isAdmin = useStore((s) => s.isAdmin);
  const authReady = useStore((s) => s.authReady);
  const logout = useStore((s) => s.logout);
  const location = useLocation();

  // Always wait for Firebase to resolve before making access decisions.
  // Never skip based on cached isAdmin — localStorage is user-writable.
  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f5f5]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-gray-800" />
      </div>
    );
  }

  if (!user || !isAdmin) return <Navigate to="/" replace />;

  const handleLogout = async () => {
    await signOut(auth);
    logout();
  };

  return (
    <div className="min-h-screen flex bg-[#f5f5f5]">
      {/* Mobile warning */}
      <div className="fixed inset-x-0 top-0 z-[100] flex items-center justify-center gap-2 bg-amber-500 px-4 py-2.5 text-[12px] font-semibold text-white md:hidden">
        <ShieldCheck className="h-4 w-4 shrink-0" />
        Admin panel is optimised for desktop.
      </div>

      {/* Sidebar */}
      <aside className="w-64 min-h-screen bg-[#0c0c0a] text-white flex flex-col fixed top-0 left-0 z-50">
        <div className="p-6 border-b border-white/10">
          <span className="font-logo text-xl font-bold tracking-wide" style={{ color: '#85e0e0' }}>
            KNOCKKNOCK
          </span>
          <div className="flex items-center gap-1.5 mt-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#85e0e0]" />
            <p className="text-[11px] text-gray-500 uppercase tracking-widest">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#85e0e0]/10 text-[#85e0e0]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="px-4 py-3 mb-1 bg-white/5 rounded-xl">
            <p className="text-[11px] text-gray-500 uppercase tracking-wider mb-0.5">Signed in as</p>
            <p className="text-sm font-bold text-white truncate">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors mt-1"
          >
            ← Back to Store
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 min-h-screen">
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/orders" element={<AdminOrders />} />
          <Route path="/products" element={<AdminProducts />} />
          <Route path="/accessories" element={<AdminAccessories />} />
        </Routes>
      </main>
    </div>
  );
}
