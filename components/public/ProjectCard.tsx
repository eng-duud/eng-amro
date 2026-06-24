'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ProjectData {
  id: string;
  title: string;
  short_description: string;
  category_name: string;
  cover_url: string;
  is_featured: boolean;
}

export default function ProjectCard({
  project,
  index,
}: {
  project: ProjectData;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={cn(
        'group relative rounded-xl overflow-hidden border border-[#1A1A1A] bg-[#111] cursor-pointer',
        project.is_featured ? 'md:col-span-2 md:row-span-2' : '',
      )}
    >
      <Link href={`/projects/${project.id}`} className="block w-full h-full">
        {/* Image */}
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <Image
            src={project.cover_url || '/project-placeholder.svg'}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Gold overlay on hover */}
          <div className="absolute inset-0 bg-gold/0 transition-all duration-500 group-hover:bg-gold/90 flex items-center justify-center">
            <div className="text-center px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
              <h3 className="text-[#0D0D0D] text-xl font-bold font-playfair mb-1">
                {project.title}
              </h3>
              <span className="inline-block text-xs text-[#0D0D0D]/70 bg-[#0D0D0D]/10 rounded-full px-3 py-1 font-dm">
                {project.category_name}
              </span>
              <div className="mt-4 flex justify-center">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0D0D0D] text-gold">
                  <ArrowUpLeft size={18} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom info (visible when not hovered on desktop) */}
        <div className="p-4 flex items-center justify-between md:hidden">
          <div>
            <h3 className="text-sm font-semibold text-text-primary font-dm truncate">
              {project.title}
            </h3>
            <span className="text-xs text-text-muted font-dm">{project.category_name}</span>
          </div>
          <ArrowUpLeft size={16} className="text-gold shrink-0" />
        </div>
      </Link>
    </motion.div>
  );
}
