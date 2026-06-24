'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const BIO = `طالب شغوف جداً بالبرمجة والحاسوب، حاولت جاهداً استغلال هذا الشغف في إنتاج خدمات ومواقع وأنظمة بدقة عالية تنظم لأصحاب المشاريع أعمالهم. أسعى لتعلم المزيد والتطوير من الذات والحرص على تقديم الخدمة بكفاءة عالية. أؤمن بأن البرمجة ليست مجرد كتابة كود، بل هي فن حل المشكلات وبناء أدوات تساهم في نمو الأعمال.`;

interface Stats {
  projectCount: number;
  clientCount: number;
}

function StatCard({ label, value, index }: { label: string; value: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center p-6 rounded-xl border border-[#1A1A1A] bg-[#0D0D0D]/50 backdrop-blur-sm"
    >
      <div className="text-3xl font-bold text-gold font-playfair mb-1">{value}</div>
      <div className="text-sm text-text-muted font-dm">{label}</div>
    </motion.div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [stats, setStats] = useState<Stats>({ projectCount: 0, clientCount: 0 });

  useEffect(() => {
    fetch('/api/projects')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setStats({
            projectCount: data.length,
            clientCount: data.reduce((sum: number, p: { clients_count?: number }) => sum + (p.clients_count || 0), 0),
          });
        }
      })
      .catch(() => {});
  }, []);

  const STATS = [
    { label: 'سنوات الخبرة', value: '2+' },
    { label: 'إجمالي المشاريع', value: String(stats.projectCount) },
    { label: 'إجمالي العملاء', value: String(stats.clientCount) },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-gold text-xs tracking-[0.3em] font-dm">ABOUT</span>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 font-playfair">
          من أنا
        </h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-[#1A1A1A] bg-[#111]">
            <Image
              src="/avatar-placeholder.svg"
              alt="عمرو خالد الجمل"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p className="text-text-muted leading-[1.8] text-base md:text-lg font-dm">
            {BIO}
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 mt-6 text-gold text-sm font-dm hover:underline"
          >
            شاهد أعمالي <ArrowLeft size={14} />
          </Link>
        </motion.div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-16">
        {STATS.map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i} />
        ))}
      </div>
    </section>
  );
}
