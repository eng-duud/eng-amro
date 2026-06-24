'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, Eye, EyeOff, Plus } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category?: { name: string } | null;
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch('/api/projects')
      .then((r) => r.json())
      .then(setProjects)
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const togglePublish = async (id: string, current: boolean) => {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    await fetch(`/api/projects/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_published: !current }),
    });
    load();
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`حذف "${title}"؟`)) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    load();
  };

  const stats = {
    total: projects.length,
    published: projects.filter((p) => p.is_published).length,
    hidden: projects.filter((p) => !p.is_published).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary font-playfair">المشاريع</h1>
          <p className="text-sm text-text-muted mt-1 font-dm">إدارة وعرض جميع المشاريع</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gold text-[#0D0D0D] text-sm font-semibold font-dm hover:bg-gold/90 transition-colors"
        >
          <Plus size={16} />
          إضافة مشروع
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'الإجمالي', value: stats.total, color: 'text-gold' },
          { label: 'منشور', value: stats.published, color: 'text-green-400' },
          { label: 'مخفي', value: stats.hidden, color: 'text-yellow-400' },
        ].map((s) => (
          <div key={s.label} className="bg-[#111] border border-[#1A1A1A] rounded-xl p-4">
            <div className={`text-xl font-bold font-playfair ${s.color}`}>{s.value}</div>
            <div className="text-xs text-text-muted mt-0.5 font-dm">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-[#111] border border-[#1A1A1A] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1A1A1A] text-text-muted text-xs">
                <th className="text-right px-4 py-3 font-dm">المشروع</th>
                <th className="text-right px-4 py-3 font-dm">الفئة</th>
                <th className="text-right px-4 py-3 font-dm">الحالة</th>
                <th className="text-right px-4 py-3 font-dm">التاريخ</th>
                <th className="text-right px-4 py-3 font-dm">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-text-muted font-dm">
                    جارٍ التحميل...
                  </td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-text-muted font-dm">
                    لا توجد مشاريع بعد
                  </td>
                </tr>
              ) : (
                projects.map((p) => (
                  <tr key={p.id} className="border-b border-[#1A1A1A] last:border-0 hover:bg-[#0D0D0D]/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="text-text-primary font-medium font-dm">{p.title}</div>
                    </td>
                    <td className="px-4 py-3 text-text-muted font-dm">
                      {p.category?.name || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs rounded-full px-2 py-0.5 font-dm ${
                          p.is_published
                            ? 'bg-green-400/10 text-green-400'
                            : 'bg-yellow-400/10 text-yellow-400'
                        }`}
                      >
                        {p.is_published ? 'منشور' : 'مخفي'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-text-muted font-dm text-xs">
                      {new Date(p.created_at).toLocaleDateString('ar-SA')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => togglePublish(p.id, p.is_published)}
                          className="p-1.5 rounded-md text-text-muted hover:text-gold hover:bg-[#0D0D0D] transition-colors"
                          title={p.is_published ? 'إخفاء' : 'نشر'}
                        >
                          {p.is_published ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                        <Link
                          href={`/admin/projects/${p.id}/edit`}
                          className="p-1.5 rounded-md text-text-muted hover:text-blue-400 hover:bg-[#0D0D0D] transition-colors"
                        >
                          <Pencil size={15} />
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id, p.title)}
                          className="p-1.5 rounded-md text-text-muted hover:text-red-400 hover:bg-[#0D0D0D] transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
