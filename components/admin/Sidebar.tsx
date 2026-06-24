'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  Tags,
  LogOut,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'الرئيسية', href: '/admin', icon: LayoutDashboard },
  { label: 'المشاريع', href: '/admin/projects', icon: FolderKanban },
  { label: 'الفئات', href: '/admin/categories', icon: Tags },
  { label: 'الرسائل', href: '/admin/messages', icon: MessageSquare },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen bg-[#0D0D0D] border-l border-[#1A1A1A] flex flex-col shrink-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-[#1A1A1A]">
        <Link href="/admin" className="flex items-center gap-2">
          <ChevronLeft size={18} className="text-gold" />
          <span className="text-sm font-bold text-gold font-playfair">لوحة التحكم</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all font-dm',
                active
                  ? 'bg-gold/10 text-gold border-r-2 border-gold'
                  : 'text-text-muted hover:text-text-primary hover:bg-[#111]',
              )}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-[#1A1A1A]">
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="flex w-full items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-text-muted hover:text-red-400 hover:bg-[#111] transition-all font-dm"
        >
          <LogOut size={18} />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}
