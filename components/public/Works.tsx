'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import ProjectCard, { type ProjectData } from './ProjectCard';

export default function Works() {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [categories, setCategories] = useState<string[]>(['الكل']);
  const [active, setActive] = useState('الكل');
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  useEffect(() => {
    Promise.all([
      fetch('/api/projects').then((r) => r.json()),
      fetch('/api/categories').then((r) => r.json()),
    ])
      .then(([projectsData, categoriesData]) => {
        if (Array.isArray(projectsData)) {
          setProjects(
            projectsData.map((p: { id: string; title: string; short_description: string; images?: string[]; is_featured?: boolean; category?: { name: string } | null }) => ({
              id: p.id,
              title: p.title,
              short_description: p.short_description,
              category_name: p.category?.name || 'عام',
              cover_url: (p.images && p.images.length > 0) ? p.images[0] : '/project-placeholder.svg',
              is_featured: p.is_featured || false,
            })),
          );
        }
        if (Array.isArray(categoriesData)) {
          setCategories(['الكل', ...categoriesData.map((c: { name: string }) => c.name)]);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = active === 'الكل'
    ? projects
    : projects.filter((p) => p.category_name === active);

  if (loading) {
    return (
      <section id="works" ref={sectionRef} className="py-24 md:py-32 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center">
          <span className="text-gold text-xs tracking-[0.3em] font-dm">WORKS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 font-playfair">أعمالي</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-text-muted/40 mt-8 font-dm">جارٍ التحميل...</p>
        </div>
      </section>
    );
  }

  if (projects.length === 0) {
    return null;
  }

  return (
    <section
      id="works"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="text-gold text-xs tracking-[0.3em] font-dm">WORKS</span>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 font-playfair">
          أعمالي
        </h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
      </motion.div>

      {categories.length > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-dm transition-all duration-300 border',
                active === cat
                  ? 'bg-gold text-[#0D0D0D] border-gold'
                  : 'bg-transparent text-text-muted border-[#1A1A1A] hover:border-gold/40 hover:text-gold',
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      )}

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 text-text-muted"
        >
          <p className="text-lg font-dm">لا توجد مشاريع في هذه الفئة بعد</p>
          <p className="text-sm mt-2 text-text-muted/60 font-dm">قريباً</p>
        </motion.div>
      )}
    </section>
  );
}
