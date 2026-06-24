import { Globe, ExternalLink, Mail, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const SOCIAL_LINKS = [
  { icon: Globe, href: 'https://github.com/eng-amro', label: 'GitHub' },
  { icon: ExternalLink, href: 'https://linkedin.com/in/eng-amro', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:eng.amro@example.com', label: 'البريد الإلكتروني' },
];

const QUICK_LINKS = [
  { label: 'الرئيسية', href: '/' },
  { label: 'مشاريعي', href: '/projects' },
  { label: 'اتصل بي', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1A1A1A] bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
            <div className="md:col-span-5">
              <Link href="/" className="flex items-center gap-2.5 group w-fit">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/30 transition-all duration-300 group-hover:border-gold/60 group-hover:shadow-[0_0_20px_-5px_rgba(201,169,110,0.3)]">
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
              <p className="mt-5 text-sm text-text-muted/50 font-dm leading-relaxed max-w-sm">
                مهندس برمجيات أحول شغفي بالبرمجة إلى حلول تقنية أنيقة وعالية الدقة. أركز على بناء تجارب رقمية
                سلسة تجمع بين الأداء العالي والتصميم المتميز.
              </p>
            </div>

            <div className="md:col-span-3 md:mr-8">
              <h4 className="text-xs font-semibold tracking-widest text-text-muted/40 uppercase mb-5 font-dm">
                روابط سريعة
              </h4>
              <ul className="flex flex-col gap-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-text-muted/60 transition-all duration-300 hover:text-gold font-dm"
                    >
                      <ChevronLeft size={12} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-semibold tracking-widest text-text-muted/40 uppercase mb-5 font-dm">
                تواصل معي
              </h4>
              <ul className="flex flex-col gap-3">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-sm text-text-muted/60 transition-all duration-300 hover:text-gold font-dm"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1A1A] transition-all duration-300 group-hover:border-gold/40 group-hover:bg-gold/5">
                        <s.icon size={14} />
                      </span>
                      <span>{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-[#1A1A1A]">
          <p className="text-xs text-text-muted/30 font-dm">
            © {new Date().getFullYear()} عمرو خالد الجمل. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs text-text-muted/20 font-dm">
            صمم وطور بواسطة عمرو خالد الجمل
          </p>
        </div>
      </div>
    </footer>
  );
}
