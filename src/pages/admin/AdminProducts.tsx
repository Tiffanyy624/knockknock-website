import { useState } from 'react';
import { ChevronDown, ChevronUp, Pencil, Check, X, Eye, EyeOff } from 'lucide-react';
import { productsData } from '../../data/products';
import { useStore } from '../../store/useStore';
import { saveSeriesOverride } from '../../lib/productsService';

export default function AdminProducts() {
  const [expandedSeries, setExpandedSeries] = useState<string | null>(productsData[0]?.id ?? null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ price: '', featured: false });
  const [saving, setSaving] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const seriesOverrides = useStore(s => s.seriesOverrides);
  const setSeriesOverride = useStore(s => s.setSeriesOverride);
  const showToast = useStore(s => s.showToast);

  const rarityColor: Record<string, string> = {
    Secret: 'bg-purple-100 text-purple-700',
    Rare: 'bg-amber-100 text-amber-700',
    Common: 'bg-gray-100 text-gray-600',
  };

  const startEdit = (series: typeof productsData[0]) => {
    const override = seriesOverrides[series.id];
    setEditForm({
      price: String(override?.price ?? series.price),
      featured: override?.featured ?? series.featured ?? false,
    });
    setEditingId(series.id);
  };

  const toggleActive = async (seriesId: string, currentActive: boolean) => {
    setTogglingId(seriesId);
    try {
      const data = { active: !currentActive };
      await saveSeriesOverride(seriesId, data);
      setSeriesOverride(seriesId, data);
      showToast(!currentActive ? 'Series listed' : 'Series delisted', !currentActive ? 'success' : 'info');
    } catch {
      showToast('Failed to update — check your connection', 'error');
    } finally {
      setTogglingId(null);
    }
  };

  const saveEdit = async (seriesId: string) => {
    const price = parseFloat(editForm.price);
    if (isNaN(price) || price <= 0) {
      showToast('Please enter a valid price greater than 0', 'error');
      return;
    }
    setSaving(true);
    try {
      const data = { price, featured: editForm.featured };
      await saveSeriesOverride(seriesId, data);
      setSeriesOverride(seriesId, data);
      setEditingId(null);
      showToast('Series updated', 'success');
    } catch {
      // Roll back form to last saved values so admin sees the actual current state
      const series = productsData.find(s => s.id === seriesId);
      if (series) {
        const currentOverride = seriesOverrides[seriesId];
        setEditForm({
          price: String(currentOverride?.price ?? series.price),
          featured: currentOverride?.featured ?? series.featured ?? false,
        });
      }
      showToast('Failed to save — check your connection', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <p className="text-sm text-gray-500 mt-1">
          {productsData.length} series · {productsData.reduce((a, s) => a + s.characters.length, 0)} characters
        </p>
      </div>

      <div className="space-y-4">
        {productsData.map((series) => {
          const isOpen = expandedSeries === series.id;
          const isEditing = editingId === series.id;
          const override = seriesOverrides[series.id];
          const currentPrice = override?.price ?? series.price;
          const currentFeatured = override?.featured ?? series.featured ?? false;
          const currentActive = override?.active ?? true;
          const isToggling = togglingId === series.id;
          const byRarity = {
            Secret: series.characters.filter((c) => c.rarity === 'Secret').length,
            Rare: series.characters.filter((c) => c.rarity === 'Rare').length,
            Common: series.characters.filter((c) => c.rarity === 'Common').length,
          };

          return (
            <div key={series.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Series header */}
              <div className="flex items-center">
                <button
                  onClick={() => setExpandedSeries(isOpen ? null : series.id)}
                  className="flex-1 flex items-center gap-4 p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="w-16 h-16 rounded-xl shrink-0 overflow-hidden">
                    <img src={series.image} alt={series.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h2 className={`font-bold ${currentActive ? 'text-gray-900' : 'text-gray-400'}`}>{series.name}</h2>
                      {!currentActive && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-red-50 text-red-500 rounded-full">
                          Inactive
                        </span>
                      )}
                      {currentFeatured && currentActive && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#85e0e0]/15 text-[#3bbfbf] rounded-full">
                          Featured
                        </span>
                      )}
                      {override && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-50 text-amber-600 rounded-full">
                          Modified
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-1">{series.description}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm font-bold text-gray-900">RM{currentPrice.toFixed(2)}</span>
                      <div className="flex gap-2">
                        {Object.entries(byRarity).map(([r, count]) =>
                          count > 0 ? (
                            <span key={r} className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${rarityColor[r]}`}>
                              {count} {r}
                            </span>
                          ) : null
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 text-gray-400">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                <button
                  onClick={() => toggleActive(series.id, currentActive)}
                  disabled={isToggling}
                  className={`p-2 rounded-xl transition-colors disabled:opacity-50 ${currentActive ? 'text-gray-400 hover:text-red-500 hover:bg-red-50' : 'text-red-400 hover:text-green-600 hover:bg-green-50'}`}
                  aria-label={currentActive ? 'Delist series' : 'List series'}
                  title={currentActive ? 'Delist (hide from shop)' : 'List (show in shop)'}
                >
                  {isToggling
                    ? <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                    : currentActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />
                  }
                </button>
                <button
                  onClick={() => isEditing ? setEditingId(null) : startEdit(series)}
                  className="mr-6 p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                  aria-label="Edit series"
                >
                  {isEditing ? <X className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
                </button>
              </div>

              {/* Inline edit form */}
              {isEditing && (
                <div className="border-t border-gray-100 bg-gray-50 px-6 py-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Edit Series Config</p>
                  <div className="flex flex-wrap items-end gap-6">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Price (RM)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={editForm.price}
                        onChange={e => setEditForm(f => ({ ...f, price: e.target.value }))}
                        className="w-32 px-3 py-2 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#85e0e0]/50 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Featured</label>
                      <button
                        type="button"
                        onClick={() => setEditForm(f => ({ ...f, featured: !f.featured }))}
                        className={`relative w-12 h-6 rounded-full transition-colors ${editForm.featured ? 'bg-[#85e0e0]' : 'bg-gray-200'}`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${editForm.featured ? 'translate-x-6' : ''}`} />
                      </button>
                    </div>

                    <div className="flex gap-2 ml-auto">
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-4 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => saveEdit(series.id)}
                        disabled={saving}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold bg-[#85e0e0] text-[#0a4a4a] hover:bg-[#6bd6d6] transition-colors disabled:opacity-50"
                      >
                        {saving ? (
                          <div className="w-3.5 h-3.5 border-2 border-[#0a4a4a]/30 border-t-[#0a4a4a] rounded-full animate-spin" />
                        ) : (
                          <Check className="w-3.5 h-3.5" />
                        )}
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Characters grid */}
              {isOpen && (
                <div className="border-t border-gray-100 p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {series.characters.map((char) => (
                      <div key={char.id} className="flex flex-col items-center text-center group">
                        <div
                          className="w-full aspect-square rounded-xl overflow-hidden mb-2 border-2 border-transparent group-hover:border-[#85e0e0] transition-colors"
                        >
                          <img
                            src={char.image}
                            alt={char.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="text-xs font-bold text-gray-800 leading-tight">{char.name}</p>
                        <span className={`mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${rarityColor[char.rarity]}`}>
                          {char.rarity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
