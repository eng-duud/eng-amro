'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FolderKanban, MessageSquare, Eye, EyeOff } from 'lucide-react';

interface Stats {
  totalProjects: number;
  published: number;
  hidden: number;
  unreadMessages: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    Promise.all([
      fetch('/api/projects').then((r) => r.json()),
      fetch('/api/categories').then((r) => r.json()),
    ])
      .then(([projects]) => {
        const published = projects.filter((p: { is_published: boolean }) => p.is_published).length;
        setStats({
          totalProjects: projects.length,
          published,
          hidden: projects.length - published,
          unreadMessages: 0,
        });
      })
      .catch(() => {});
  }, []);

  const cards = [
    {
      label: 'إجمالي المشاريع',
      value: stats?.totalProjects ?? '—',
      icon: FolderKanban,
      color: 'text-gold',
    },
    {
      label: 'منشور',
      value: stats?.published ?? '—',
      icon: Eye,
      color: 'text-green-400',
    },
    {
      label: 'مخفي',
      value: stats?.hidden ?? '—',
      icon: EyeOff,
      color: 'text-yellow-400',
    },
    {
      label: 'رسائل جديدة',
      value: stats?.unreadMessages ?? '—',
      icon: MessageSquare,
      color: 'text-blue-400',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary font-playfair">الرئيسية</h1>
        <p className="text-sm text-text-muted mt-1 font-dm">نظرة عامة على لوحة التحكم</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-[#111] border border-[#1A1A1A] rounded-xl p-5 space-y-3"
          >
            <card.icon size={22} className={card.color} />
            <div>
              <div className={`text-2xl font-bold font-playfair ${card.color}`}>{card.value}</div>
              <div className="text-xs text-text-muted mt-0.5 font-dm">{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <Link
          href="/admin/projects/new"
          className="px-5 py-2.5 rounded-lg bg-gold text-[#0D0D0D] font-semibold text-sm font-dm hover:bg-gold/90 transition-colors"
        >
          + إضافة مشروع جديد
        </Link>
        <Link
          href="/admin/messages"
          className="px-5 py-2.5 rounded-lg border border-[#1A1A1A] text-text-muted text-sm font-dm hover:text-text-primary transition-colors"
        >
          عرض الرسائل
        </Link>
      </div>
    </div>
  );
}
