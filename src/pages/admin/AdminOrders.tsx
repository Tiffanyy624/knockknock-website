import { useEffect, useState, useMemo } from 'react';
import { Search, RefreshCw, AlertCircle, PackageOpen } from 'lucide-react';
import { getAllOrders, updateOrderShippingStatus, GlobalOrder } from '../../lib/adminService';
import { productsData } from '../../data/products';

type FilterStatus = 'all' | 'to-unbox' | 'unboxed';
type ShippingStatus = 'processing' | 'shipped' | 'delivered';

export default function AdminOrders() {
  const [orders, setOrders] = useState<GlobalOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllOrders();
      setOrders(data);
    } catch (e: any) {
      setError(e?.message || 'Failed to load orders. Check Firestore rules.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchesFilter = filter === 'all' || o.status === filter;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.userName.toLowerCase().includes(q) ||
        o.userEmail.toLowerCase().includes(q) ||
        o.seriesId.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [orders, filter, search]);

  const handleShippingUpdate = async (orderId: string, userId: string, newStatus: ShippingStatus) => {
    setUpdatingId(orderId);
    const ok = await updateOrderShippingStatus(orderId, userId, newStatus);
    if (ok) {
      setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, shippingStatus: newStatus } : o));
    }
    setUpdatingId(null);
  };

  const counts = {
    all: orders.length,
    'to-unbox': orders.filter((o) => o.status === 'to-unbox').length,
    unboxed: orders.filter((o) => o.status === 'unboxed').length,
  };

  const FILTER_TABS: { id: FilterStatus; label: string }[] = [
    { id: 'all', label: 'All Orders' },
    { id: 'to-unbox', label: 'To Unbox' },
    { id: 'unboxed', label: 'Unboxed' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-500 mt-1">{orders.length} total orders</p>
        </div>
        <button
          onClick={load}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-red-700">Could not load orders</p>
            <p className="text-xs text-red-600 mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Filters + Search */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border-b border-gray-100">
          {/* Status tabs */}
          <div className="flex gap-1">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  filter === tab.id
                    ? 'bg-[#0c0c0a] text-white'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {tab.label}
                <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                  filter === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                }`}>
                  {counts[tab.id]}
                </span>
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-xs sm:ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, ID…"
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
            />
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="p-6 space-y-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-50 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <PackageOpen className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">No orders found</p>
            {search && (
              <button onClick={() => setSearch('')} className="mt-2 text-sm text-[#85e0e0] hover:underline">
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Order ID</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Series</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Character</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Shipping</th>
                  <th className="text-right px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => {
                  const series = productsData.find((s) => s.id === order.seriesId);
                  const character = series?.characters.find((c) => c.id === order.characterId);
                  return (
                    <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-gray-500">
                        #{order.id.toUpperCase().slice(0, 8)}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">{order.userName}</p>
                        <p className="text-xs text-gray-400">{order.userEmail}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {series?.image && (
                            <img src={series.image} alt="" className="w-7 h-7 object-contain rounded shrink-0" />
                          )}
                          <span className="text-gray-700 text-xs">{series?.name ?? order.seriesId}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {character ? (
                          <div className="flex items-center gap-2">
                            <img src={character.image} alt="" className="w-7 h-7 object-contain rounded" />
                            <div>
                              <p className="text-xs font-medium text-gray-800">{character.name}</p>
                              <span className={`text-[10px] font-bold ${
                                character.rarity === 'Secret' ? 'text-purple-500' :
                                character.rarity === 'Rare' ? 'text-amber-500' : 'text-gray-400'
                              }`}>
                                {character.rarity}
                              </span>
                            </div>
                          </div>
                        ) : order.characterId ? (
                          <span className="font-mono text-[10px] text-gray-400" title={order.characterId}>
                            {order.characterId.slice(0, 10)}…
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500">
                        {new Date(order.date).toLocaleDateString('en-GB', {
                          day: 'numeric', month: 'short', year: 'numeric',
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                          order.status === 'unboxed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}>
                          {order.status === 'unboxed' ? 'Unboxed' : 'To Unbox'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={order.shippingStatus ?? 'processing'}
                          disabled={updatingId === order.id}
                          onChange={(e) => handleShippingUpdate(order.id, order.userId, e.target.value as ShippingStatus)}
                          className={`text-xs font-medium border rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-black transition-colors ${
                            updatingId === order.id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                          } ${
                            order.shippingStatus === 'delivered' ? 'bg-green-50 border-green-200 text-green-700' :
                            order.shippingStatus === 'shipped' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                            'bg-yellow-50 border-yellow-200 text-yellow-700'
                          }`}
                        >
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-gray-900">
                        RM{(order.price ?? 0).toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer count */}
        {!loading && filtered.length > 0 && (
          <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 text-xs text-gray-500">
            Showing {filtered.length} of {orders.length} orders
          </div>
        )}
      </div>
    </div>
  );
}
