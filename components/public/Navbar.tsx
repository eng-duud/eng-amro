'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useTheme } from '@/lib/theme';

const NAV_ITEMS = [
  { label: 'الرئيسية', href: '/' },
  { label: 'مشاريعي', href: '/projects' },
  { label: 'اتصل بي', href: '/contact' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-[#0D0D0D]/80 backdrop-blur-xl border-b border-[#1A1A1A]/80 shadow-[0_1px_30px_-10px_rgba(0,0,0,0.5)]'
          : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group select-none ml-4 md:ml-0">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-gold/30 transition-all duration-300 group-hover:border-gold/60 group-hover:shadow-[0_0_15px_-3px_rgba(201,169,110,0.25)]">
            <img
              src="/avatar-placeholder.svg"
              alt="عمرو خالد الجمل"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-wider text-gold font-playfair">عمرو خالد الجمل</span>
            <span className="text-[10px] tracking-[0.2em] text-text-muted/50 font-dm">FULL-STACK DEVELOPER</span>
          </div>
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'relative px-4 py-2 text-sm font-dm rounded-lg transition-all duration-300',
                  pathname === item.href
                    ? 'text-gold'
                    : 'text-text-muted/70 hover:text-gold hover:bg-gold/5',
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={theme === 'dark' ? 'إضاءة' : 'تعتيم'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1A1A] text-text-muted/60 transition-all duration-300 hover:text-gold hover:border-gold/40 hover:bg-gold/5"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            onClick={() => setOpen(true)}
            aria-label="القائمة"
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[#1A1A1A] text-text-muted/60 transition-all duration-300 hover:text-gold hover:border-gold/40"
          >
            <Menu size={15} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-72 z-50 bg-[#0D0D0D] border-l border-[#1A1A1A] flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-[#1A1A1A]">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-gold/30">
                    <img
                      src="/avatar-placeholder.svg"
                      alt="عمرو خالد الجمل"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-bold text-gold font-playfair">عمرو خالد الجمل</span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1A1A1A] text-text-muted/60 transition-all hover:text-gold hover:border-gold/40"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="flex-1 p-6">
                <ul className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          'block px-4 py-3 text-base rounded-lg transition-all font-dm',
                          pathname === item.href
                            ? 'text-gold bg-gold/5'
                            : 'text-text-muted/70 hover:text-gold hover:bg-gold/5',
                        )}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="p-6 border-t border-[#1A1A1A]">
                <p className="text-xs text-text-muted/40 font-dm text-center">
                  © {new Date().getFullYear()} عمرو خالد الجمل
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
