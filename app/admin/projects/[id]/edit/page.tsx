'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ProjectForm from '@/components/admin/ProjectForm';

interface FormData {
  id: string;
  title: string;
  category_id: string;
  short_description: string;
  full_description: string;
  images: string[];
  github_url: string;
  live_url: string;
  tools: string[];
  clients_count: number;
  is_published: boolean;
  is_featured: boolean;
}

export default function EditProjectPage() {
  const params = useParams();
  const [project, setProject] = useState<FormData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/projects/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        const { id, ...rest } = data;
        setProject({ id, ...rest });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="text-center text-text-muted py-12 font-dm">جارٍ التحميل...</div>
    );
  }

  if (!project) {
    return (
      <div className="text-center text-red-400 py-12 font-dm">المشروع غير موجود</div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-6 font-playfair">
        تعديل: {project.title}
      </h1>
      <ProjectForm initial={project} />
    </div>
  );
}
