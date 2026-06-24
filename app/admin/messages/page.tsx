'use client';

import { useEffect, useState } from 'react';
import { Trash2, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<Message | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch('/api/contact')
      .then((r) => r.json())
      .catch(() => [])
      .then((data) => {
        // For now, we'll just show empty state since /api/contact only handles POST
        setMessages(data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const markRead = async (id: string) => {
    const msg = messages.find((m) => m.id === id);
    if (!msg || msg.is_read) return;
    await fetch(`/api/contact`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, is_read: true } : m)),
    );
  };

  const handleDelete = async (id: string) => {
    if (!confirm('حذف الرسالة؟')) return;
    await fetch(`/api/contact`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary font-playfair">الرسائل</h1>
        <p className="text-sm text-text-muted mt-1 font-dm">عرض وإدارة الرسائل الواردة</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
        {/* List */}
        <div className="bg-[#111] border border-[#1A1A1A] rounded-xl overflow-y-auto">
          {loading ? (
            <div className="p-8 text-center text-text-muted text-sm font-dm">جارٍ التحميل...</div>
          ) : messages.length === 0 ? (
            <div className="p-8 text-center text-text-muted text-sm font-dm">
              <Mail size={32} className="mx-auto mb-3 opacity-40" />
              لا توجد رسائل بعد
            </div>
          ) : (
            messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => { setSelected(msg); markRead(msg.id); }}
                className={cn(
                  'w-full text-right px-4 py-4 border-b border-[#1A1A1A] last:border-0 hover:bg-[#0D0D0D]/50 transition-colors',
                  selected?.id === msg.id ? 'bg-[#0D0D0D] border-r-2 border-gold' : '',
                  !msg.is_read ? 'border-r-2 border-gold/50' : '',
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={cn('text-sm font-dm', !msg.is_read ? 'text-text-primary font-semibold' : 'text-text-muted')}>
                    {msg.name}
                  </span>
                  <span className="text-[10px] text-text-muted font-dm">
                    {new Date(msg.created_at).toLocaleDateString('ar-SA')}
                  </span>
                </div>
                <div className="text-xs text-text-muted truncate font-dm">
                  {msg.subject || msg.body.slice(0, 60)}
                </div>
              </button>
            ))
          )}
        </div>

        {/* Detail */}
        <div className="bg-[#111] border border-[#1A1A1A] rounded-xl p-6 overflow-y-auto">
          {selected ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-text-primary font-playfair">{selected.name}</h2>
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="p-2 rounded-md text-text-muted hover:text-red-400 hover:bg-[#0D0D0D] transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-text-muted font-dm">البريد:</span>
                  <a href={`mailto:${selected.email}`} className="text-gold hover:underline font-dm">
                    {selected.email}
                  </a>
                </div>
                <div className="text-text-muted font-dm">
                  التاريخ: {new Date(selected.created_at).toLocaleString('ar-SA')}
                </div>
              </div>

              {selected.subject && (
                <div>
                  <div className="text-xs text-text-muted mb-1 font-dm">الموضوع</div>
                  <p className="text-sm text-text-primary font-dm">{selected.subject}</p>
                </div>
              )}

              <div>
                <div className="text-xs text-text-muted mb-1 font-dm">الرسالة</div>
                <p className="text-sm text-text-primary leading-relaxed whitespace-pre-wrap font-dm">
                  {selected.body}
                </p>
              </div>

              <a
                href={`mailto:${selected.email}?subject=رد: ${selected.subject || 'رسالتك'}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gold/10 text-gold text-sm font-dm hover:bg-gold/20 transition-colors"
              >
                <Mail size={16} />
                رد عبر البريد الإلكتروني
              </a>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-text-muted text-sm font-dm">
              اختر رسالة من القائمة
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
