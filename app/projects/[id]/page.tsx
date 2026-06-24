'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Code2 } from 'lucide-react';

const MOCK_PROJECT = {
  id: '1',
  title: 'نظام إدارة المياه والفوترة',
  category: 'أنظمة إدارة',
  full_description: `نظام متكامل لإدارة اشتراكات المياه وفواتير الاستهلاك. يهدف إلى تنظيم أعمال شركات المياه وتوفير تقارير دقيقة عن الاستهلاك والفوترة.

يتميز النظام بواجهة سهلة الاستخدام تدعم إدارة المشتركين، قراءات العدادات، إنشاء الفواتير آلياً، وتتبع المدفوعات. كما يوفر لوحة تحكم متقدمة تعرض مؤشرات الأداء الرئيسية.

تم بناء النظام باستخدام أحدث التقنيات لضمان السرعة والأمان، مع قاعدة بيانات قوية تدعم كميات كبيرة من البيانات.`,
  images: [
    '/project-placeholder.svg',
    '/project-placeholder.svg',
    '/project-placeholder.svg',
  ],
  tools: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
  github_url: 'https://github.com',
  live_url: 'https://example.com',
};

export default function ProjectDetailPage({ params: { id } }: { params: { id: string } }) {
  void id; // will be used when connected to real API
  const [activeImage, setActiveImage] = useState(0);
  const project = MOCK_PROJECT;

  return (
    <main className="min-h-screen bg-[#0D0D0D] pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-gold transition-colors mb-8 font-dm"
          >
            <ArrowLeft size={16} />
            رجوع للأعمال
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10"
        >
          <span className="inline-block text-xs text-gold bg-gold/10 rounded-full px-3 py-1 mb-3 font-dm">
            {project.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-text-primary font-playfair leading-tight">
            {project.title}
          </h1>
        </motion.div>

        {/* Image gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10"
        >
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#1A1A1A] bg-[#111] mb-4">
            <Image
              src={project.images[activeImage]}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {project.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-colors ${
                  i === activeImage ? 'border-gold' : 'border-[#1A1A1A]'
                }`}
              >
                <Image
                  src={img}
                  alt={`${project.title} ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <h2 className="text-xl font-bold text-text-primary mb-4 font-playfair">
              عن المشروع
            </h2>
            <div className="text-text-muted leading-[1.8] whitespace-pre-line font-dm">
              {project.full_description}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Tools */}
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-3 font-dm">
                الأدوات المستخدمة
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs text-text-muted bg-[#111] border border-[#1A1A1A] rounded-full px-3 py-1.5 font-dm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="text-sm font-semibold text-text-primary mb-3 font-dm">
                الروابط
              </h3>
              <div className="flex flex-col gap-2">
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-gold transition-colors font-dm"
                  >
                    <Code2 size={16} />
                    GitHub
                    <ExternalLink size={12} />
                  </a>
                )}
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-gold transition-colors font-dm"
                  >
                    <ExternalLink size={16} />
                    Live Site
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
