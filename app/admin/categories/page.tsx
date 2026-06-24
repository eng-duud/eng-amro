'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  _count?: { projects: number };
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [editing, setEditing] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editSlug, setEditSlug] = useState('');

  const load = () => {
    setLoading(true);
    fetch('/api/categories')
      .then((r) => r.json())
      .then(setCategories)
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const addCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newName || !newSlug) return;
    await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName, slug: newSlug }),
    });
    setNewName('');
    setNewSlug('');
    load();
  };

  const updateCategory = async (id: string) => {
    await fetch(`/api/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: editName, slug: editSlug }),
    });
    setEditing(null);
    load();
  };

  const deleteCategory = async (id: string) => {
    if (!confirm('حذف الفئة؟')) return;
    await fetch(`/api/categories/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary font-playfair">الفئات</h1>
        <p className="text-sm text-text-muted mt-1 font-dm">إدارة فئات المشاريع</p>
      </div>

      {/* Add form */}
      <form
        onSubmit={addCategory}
        className="bg-[#111] border border-[#1A1A1A] rounded-xl p-5 flex flex-wrap gap-3 items-end"
      >
        <div className="flex-1 min-w-[150px]">
          <label className="block text-xs text-text-muted mb-1 font-dm">الاسم</label>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
            className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
            placeholder="مثال: تطبيقات ويب"
          />
        </div>
        <div className="flex-1 min-w-[150px]">
          <label className="block text-xs text-text-muted mb-1 font-dm">الرابط (slug)</label>
          <input
            value={newSlug}
            onChange={(e) => setNewSlug(e.target.value)}
            required
            className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
            placeholder="مثال: web-apps"
          />
        </div>
        <button
          type="submit"
          className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gold text-[#0D0D0D] text-sm font-semibold font-dm hover:bg-gold/90 transition-colors"
        >
          <Plus size={16} />
          إضافة
        </button>
      </form>

      {/* List */}
      <div className="bg-[#111] border border-[#1A1A1A] rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1A1A1A] text-text-muted text-xs">
              <th className="text-right px-4 py-3 font-dm">الاسم</th>
              <th className="text-right px-4 py-3 font-dm">الرابط</th>
              <th className="text-right px-4 py-3 font-dm">المشاريع</th>
              <th className="text-right px-4 py-3 font-dm">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-12 text-center text-text-muted font-dm">
                  جارٍ التحميل...
                </td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-12 text-center text-text-muted font-dm">
                  لا توجد فئات بعد
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="border-b border-[#1A1A1A] last:border-0 hover:bg-[#0D0D0D]/50 transition-colors">
                  {editing === cat.id ? (
                    <>
                      <td className="px-4 py-2">
                        <input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded px-3 py-1.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <input
                          value={editSlug}
                          onChange={(e) => setEditSlug(e.target.value)}
                          className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded px-3 py-1.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
                        />
                      </td>
                      <td className="px-4 py-2 text-text-muted font-dm">
                        {cat._count?.projects ?? 0}
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateCategory(cat.id)} className="p-1 rounded text-green-400 hover:bg-[#0D0D0D]">
                            <Check size={15} />
                          </button>
                          <button onClick={() => setEditing(null)} className="p-1 rounded text-red-400 hover:bg-[#0D0D0D]">
                            <X size={15} />
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 text-text-primary font-dm">{cat.name}</td>
                      <td className="px-4 py-3 text-text-muted font-dm text-xs">{cat.slug}</td>
                      <td className="px-4 py-3 text-text-muted font-dm">{cat._count?.projects ?? 0}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setEditing(cat.id);
                              setEditName(cat.name);
                              setEditSlug(cat.slug);
                            }}
                            className="p-1.5 rounded-md text-text-muted hover:text-blue-400 hover:bg-[#0D0D0D] transition-colors"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => deleteCategory(cat.id)}
                            className="p-1.5 rounded-md text-text-muted hover:text-red-400 hover:bg-[#0D0D0D] transition-colors"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
