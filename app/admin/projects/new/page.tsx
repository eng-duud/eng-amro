'use client';

import ProjectForm from '@/components/admin/ProjectForm';

export default function NewProjectPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-6 font-playfair">إضافة مشروع جديد</h1>
      <ProjectForm />
    </div>
  );
}
