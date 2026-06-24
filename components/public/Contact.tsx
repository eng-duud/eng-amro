'use client';

import { useRef, useState, type FormEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Check, Globe, Palette } from 'lucide-react';

const SOCIALS = [
  { label: 'LinkedIn', icon: Globe, href: '#' },
  { label: 'Behance', icon: Palette, href: '#' },
  { label: 'Dribbble', icon: Globe, href: '#' },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value,
      body: (form.elements.namedItem('body') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error('فشل الإرسال');

      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMsg('حدث خطأ أثناء الإرسال. حاول مرة أخرى.');
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-gold text-xs tracking-[0.3em] font-dm">CONTACT</span>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 font-playfair">
          اكتب لي رسالة
        </h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
      </motion.div>

      <div className="grid md:grid-cols-5 gap-12 max-w-4xl mx-auto">
        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="md:col-span-3 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-xs text-text-muted mb-1.5 font-dm">
                الاسم *
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/40 font-dm outline-none transition-colors focus:border-gold/60"
                placeholder="اسمك"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs text-text-muted mb-1.5 font-dm">
                البريد الإلكتروني *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/40 font-dm outline-none transition-colors focus:border-gold/60"
                placeholder="بريدك"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-xs text-text-muted mb-1.5 font-dm">
              الموضوع
            </label>
            <input
              id="subject"
              name="subject"
              className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/40 font-dm outline-none transition-colors focus:border-gold/60"
              placeholder="موضوع الرسالة"
            />
          </div>

          <div>
            <label htmlFor="body" className="block text-xs text-text-muted mb-1.5 font-dm">
              الرسالة *
            </label>
            <textarea
              id="body"
              name="body"
              required
              rows={5}
              className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted/40 font-dm outline-none transition-colors focus:border-gold/60 resize-none"
              placeholder="رسالتك..."
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold text-[#0D0D0D] font-semibold text-sm font-dm transition-all hover:bg-gold/90 disabled:opacity-50"
          >
            {status === 'loading' && 'جارٍ الإرسال...'}
            {status === 'success' && (
              <>
                تم الإرسال <Check size={16} />
              </>
            )}
            {status === 'idle' && (
              <>
                إرسال <Send size={14} />
              </>
            )}
            {status === 'error' && 'إعادة المحاولة'}
          </button>

          {status === 'error' && (
            <p className="text-red-400 text-sm font-dm">{errorMsg}</p>
          )}
        </motion.form>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="md:col-span-2 flex md:flex-col items-start justify-center gap-4 pt-2"
        >
          <p className="text-sm text-text-muted mb-2 font-dm hidden md:block">
            تابعني على
          </p>
          <div className="flex md:flex-col gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#1A1A1A] bg-[#111] text-text-muted transition-all hover:border-gold/40 hover:text-gold hover:bg-gold/5 font-dm text-sm"
              >
                <s.icon size={18} />
                <span className="hidden md:inline">{s.label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
