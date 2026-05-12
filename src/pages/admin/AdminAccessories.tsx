import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Upload, Check, X } from 'lucide-react';
import { useAccessories } from '../../context/AccessoriesContext';
import { useStore } from '../../store/useStore';
import {
  saveAccessory,
  deleteAccessory,
  seedDefaultAccessories,
  type AccessoryDoc,
  type AccessoryKind,
} from '../../lib/accessoriesService';
import type { AccessoryItem } from '../../data/accessories';

type Tab = 'phone-case' | 'keychain';

function emptyForm(kind: AccessoryKind): AccessoryDoc {
  return { id: '', title: '', description: '', price: 0, image: '', gallery: [], variants: [], kind };
}

export default function AdminAccessories() {
  const { phoneCases, keychains, reload } = useAccessories();
  const { showToast } = useStore();
  const [tab, setTab] = useState<Tab>('phone-case');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<AccessoryDoc>(emptyForm('phone-case'));
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [galleryInput, setGalleryInput] = useState('');
  const [variantIdInput, setVariantIdInput] = useState('');
  const [variantLabelInput, setVariantLabelInput] = useState('');

  const items = tab === 'phone-case' ? phoneCases : keychains;

  const openAdd = () => {
    setForm(emptyForm(tab));
    setEditingId(null);
    setGalleryInput('');
    setVariantIdInput('');
    setVariantLabelInput('');
    setShowForm(true);
  };

  const openEdit = (item: AccessoryItem) => {
    setForm({ ...item, gallery: item.gallery ?? [], variants: item.variants ?? [], kind: tab });
    setEditingId(item.id);
    setGalleryInput((item.gallery ?? []).join('\n'));
    setVariantIdInput('');
    setVariantLabelInput('');
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.id.trim() || !form.title.trim()) return;
    setSaving(true);
    const payload: AccessoryDoc = {
      ...form,
      gallery: galleryInput.split('\n').map((s) => s.trim()).filter(Boolean),
    };
    const ok = await saveAccessory(payload);
    if (ok) {
      await reload();
      showToast(editingId ? 'Item updated' : 'Item created', 'success');
      setShowForm(false);
    } else {
      showToast('Failed to save — check your connection', 'error');
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    const ok = await deleteAccessory(id);
    if (ok) {
      await reload();
      showToast('Item deleted', 'info');
    } else {
      showToast('Failed to delete — check your connection', 'error');
    }
    setDeleteConfirmId(null);
  };

  const addVariant = () => {
    if (!variantIdInput.trim() || !variantLabelInput.trim()) return;
    setForm((f) => ({
      ...f,
      variants: [...(f.variants ?? []), { id: variantIdInput.trim(), label: variantLabelInput.trim() }],
    }));
    setVariantIdInput('');
    setVariantLabelInput('');
  };

  const removeVariant = (id: string) => {
    setForm((f) => ({ ...f, variants: (f.variants ?? []).filter((v) => v.id !== id) }));
  };

  const handleSeed = async () => {
    setSeeding(true);
    const ok = await seedDefaultAccessories();
    if (ok) {
      await reload();
      showToast('Default accessories loaded successfully', 'success');
    } else {
      showToast('Failed to load defaults — check your connection', 'error');
    }
    setSeeding(false);
  };

  const inputCls =
    'w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#85e0e0] focus:ring-2 focus:ring-[#85e0e0]/20';

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Accessories</h1>
          <p className="text-sm text-gray-500 mt-1">Manage phone cases and keychains stored in Firestore</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            Load defaults
          </button>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0c0c0a] text-sm font-semibold text-white hover:bg-[#222] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add item
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 rounded-xl p-1 w-fit">
        {(['phone-case', 'keychain'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
              tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t === 'phone-case' ? 'Phone Cases' : 'Keychains'}
            <span className="ml-2 text-xs font-bold text-[#5ecfcf]">
              {(t === 'phone-case' ? phoneCases : keychains).length}
            </span>
          </button>
        ))}
      </div>

      {/* Item grid */}
      {items.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-gray-200 p-16 text-center">
          <p className="text-gray-400 text-sm font-medium">No items yet.</p>
          <p className="text-gray-400 text-xs mt-1">
            Click <strong>Load defaults</strong> to seed from static data, or <strong>Add item</strong> to create one.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="aspect-[4/3] bg-gray-50 flex items-center justify-center p-4">
                {item.image ? (
                  <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
                ) : (
                  <span className="text-xs text-gray-300">No image</span>
                )}
              </div>
              <div className="p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{item.id}</p>
                <h3 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2">{item.title}</h3>
                <p className="text-sm font-semibold text-[#5ecfcf] mt-1">RM{item.price.toFixed(2)}</p>
                {item.variants && item.variants.length > 0 && (
                  <p className="text-xs text-gray-400 mt-0.5">
                    {item.variants.length} variant{item.variants.length > 1 ? 's' : ''}
                  </p>
                )}
                <div className="flex gap-2 mt-4">
                  {deleteConfirmId === item.id ? (
                    <div className="flex gap-1 w-full">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="flex-1 py-1.5 rounded-lg bg-red-500 text-white text-xs font-bold hover:bg-red-600 transition-colors"
                      >
                        Confirm delete
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-xs font-semibold hover:bg-gray-200 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => openEdit(item)}
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-xs font-semibold hover:bg-gray-200 transition-colors"
                      >
                        <Pencil className="w-3 h-3" />
                        Edit
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(item.id)}
                        className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit drawer */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-end">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowForm(false)}
          />
          <div className="relative z-10 w-full max-w-[480px] h-screen bg-white shadow-2xl overflow-y-auto flex flex-col">
            {/* Drawer header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-5 flex items-center justify-between z-10">
              <h2 className="text-base font-bold text-gray-900">
                {editingId ? 'Edit item' : 'Add new item'}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            {/* Form body */}
            <div className="flex-1 px-6 py-6 space-y-5">
              {/* Kind toggle */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Type</label>
                <div className="flex gap-2">
                  {(['phone-case', 'keychain'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, kind: k }))}
                      className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all ${
                        form.kind === k
                          ? 'bg-[#0c0c0a] text-white border-[#0c0c0a]'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {k === 'phone-case' ? 'Phone Case' : 'Keychain'}
                    </button>
                  ))}
                </div>
              </div>

              {/* ID */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                  ID <span className="text-gray-400 font-normal normal-case tracking-normal">(slug, e.g. pc-5)</span>
                </label>
                <input
                  type="text"
                  value={form.id}
                  onChange={(e) => setForm((f) => ({ ...f, id: e.target.value }))}
                  disabled={!!editingId}
                  placeholder="pc-5"
                  className={`${inputCls} disabled:bg-gray-50 disabled:text-gray-400`}
                />
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="Product title"
                  className={inputCls}
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  rows={3}
                  placeholder="Product description"
                  className={`${inputCls} resize-none`}
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Price (RM)</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: parseFloat(e.target.value) || 0 }))}
                  min={0}
                  step={0.01}
                  className={inputCls}
                />
              </div>

              {/* Main image */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Main image URL</label>
                <input
                  type="text"
                  value={form.image ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  placeholder="/phone-case-1.png or https://..."
                  className={inputCls}
                />
                {form.image && (
                  <div className="mt-2 h-16 w-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                    <img src={form.image} alt="" className="h-full w-full object-contain p-1" />
                  </div>
                )}
              </div>

              {/* Gallery */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                  Gallery URLs <span className="text-gray-400 font-normal normal-case tracking-normal">(one per line)</span>
                </label>
                <textarea
                  value={galleryInput}
                  onChange={(e) => setGalleryInput(e.target.value)}
                  rows={4}
                  placeholder={`/phone-case-1.png\n/phone-case-1-2.png`}
                  className={`${inputCls} resize-none font-mono text-xs`}
                />
              </div>

              {/* Variants */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Variants</label>
                {(form.variants ?? []).length > 0 && (
                  <div className="mb-3 space-y-1.5">
                    {(form.variants ?? []).map((v) => (
                      <div
                        key={v.id}
                        className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg border border-gray-100"
                      >
                        <span className="text-sm text-gray-700">
                          <span className="font-mono text-xs text-gray-400 mr-2">{v.id}</span>
                          {v.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeVariant(v.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors ml-2 shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={variantIdInput}
                    onChange={(e) => setVariantIdInput(e.target.value)}
                    placeholder="ID (iphone-16)"
                    className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-[#85e0e0]"
                  />
                  <input
                    type="text"
                    value={variantLabelInput}
                    onChange={(e) => setVariantLabelInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addVariant()}
                    placeholder="Label (iPhone 16)"
                    className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-[#85e0e0]"
                  />
                  <button
                    type="button"
                    onClick={addVariant}
                    className="px-3 py-2 rounded-lg bg-gray-900 text-white text-xs font-semibold hover:bg-gray-700 transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* Drawer footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 flex gap-3">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !form.id.trim() || !form.title.trim()}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0c0c0a] text-sm font-semibold text-white hover:bg-[#222] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                {editingId ? 'Save changes' : 'Create item'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
