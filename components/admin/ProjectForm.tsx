'use client';

import { useState, useEffect, type FormEvent, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ImagePlus, X } from 'lucide-react';

const TOOL_OPTIONS = [
  'JavaScript', 'Python', 'TypeScript', 'Go', 'Rust',
  'React', 'Next.js', 'Vue.js', 'Angular',
  'Node.js', 'Express', 'Django', 'Flask', 'Gin',
  'PostgreSQL', 'MongoDB', 'MySQL', 'Redis',
  'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Jenkins',
  'Git', 'GraphQL', 'REST APIs', 'CI/CD',
  'Figma', 'Tailwind CSS', 'Prisma', 'Three.js',
];

interface FormData {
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

interface Category {
  id: string;
  name: string;
}

interface Props {
  initial?: FormData & { id?: string };
}

const DEFAULT: FormData = {
  title: '',
  category_id: '',
  short_description: '',
  full_description: '',
  images: [],
  github_url: '',
  live_url: '',
  tools: [],
  clients_count: 0,
  is_published: true,
  is_featured: false,
};

export default function ProjectForm({ initial }: Props) {
  const router = useRouter();
  const [data, setData] = useState<FormData>(initial ?? DEFAULT);
  const [categories, setCategories] = useState<Category[]>([]);
  const [saving, setSaving] = useState(false);
  const [toolInput, setToolInput] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch('/api/categories')
      .then((r) => r.json())
      .then(setCategories)
      .catch(() => {});
  }, []);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const addTool = (tool: string) => {
    if (tool && !data.tools.includes(tool)) {
      update('tools', [...data.tools, tool]);
    }
    setToolInput('');
  };

  const removeTool = (tool: string) =>
    update('tools', data.tools.filter((t) => t !== tool));

  const handleImageUpload = async (files: FileList | null) => {
    if (!files?.length) return;
    // Placeholder: 실제 Cloudinary 업로드는 여기서 구현
    // For now, just store the file names as mock URLs
    const urls: string[] = [];
    for (const file of Array.from(files)) {
      urls.push(URL.createObjectURL(file));
    }
    update('images', [...data.images, ...urls]);
  };

  const removeImage = (idx: number) =>
    update('images', data.images.filter((_, i) => i !== idx));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...data,
      clients_count: Number(data.clients_count),
    };

    try {
      const url = initial?.id
        ? `/api/projects/${initial.id}`
        : '/api/projects';
      const method = initial?.id ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/admin/projects');
      } else {
        alert('فشل الحفظ');
      }
    } catch {
      alert('حدث خطأ');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      {/* Basic info */}
      <div className="bg-[#111] border border-[#1A1A1A] rounded-xl p-6 space-y-5">
        <h2 className="text-lg font-bold text-text-primary font-playfair">معلومات المشروع</h2>

        <div>
          <label className="block text-xs text-text-muted mb-1.5 font-dm">اسم المشروع *</label>
          <input
            value={data.title}
            onChange={(e) => update('title', e.target.value)}
            required
            className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs text-text-muted mb-1.5 font-dm">الفئة</label>
            <select
              value={data.category_id}
              onChange={(e) => update('category_id', e.target.value)}
              className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
            >
              <option value="">بدون فئة</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-text-muted mb-1.5 font-dm">عدد العملاء</label>
            <input
              type="number"
              min={0}
              value={data.clients_count}
              onChange={(e) => update('clients_count', Number(e.target.value))}
              className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-text-muted mb-1.5 font-dm">
            الوصف القصير * (أقصى 120 حرفاً)
          </label>
          <input
            value={data.short_description}
            onChange={(e) => update('short_description', e.target.value)}
            maxLength={120}
            required
            className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
          />
          <span className="text-xs text-text-muted mt-1 block font-dm">
            {data.short_description.length}/120
          </span>
        </div>

        <div>
          <label className="block text-xs text-text-muted mb-1.5 font-dm">الوصف الكامل</label>
          <textarea
            rows={5}
            value={data.full_description}
            onChange={(e) => update('full_description', e.target.value)}
            className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60 resize-none"
          />
        </div>
      </div>

      {/* Images */}
      <div className="bg-[#111] border border-[#1A1A1A] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-text-primary font-playfair">الصور</h2>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleImageUpload(e.dataTransfer.files); }}
          onClick={() => fileInput.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
            dragOver ? 'border-gold bg-gold/5' : 'border-[#1A1A1A] hover:border-gold/40'
          }`}
        >
          <ImagePlus size={32} className="mx-auto text-text-muted mb-2" />
          <p className="text-sm text-text-muted font-dm">
            اسحب الصور هنا أو انقر للاختيار
          </p>
          <p className="text-xs text-text-muted/50 mt-1 font-dm">أقصى 5 صور</p>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => handleImageUpload(e.target.files)}
          />
        </div>

        {data.images.length > 0 && (
          <div className="flex gap-3 flex-wrap">
            {data.images.map((url, i) => (
              <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-[#1A1A1A] group">
                <Image src={url} alt={`صورة ${i + 1}`} fill className="object-cover" unoptimized />
                {i === 0 && (
                  <span className="absolute top-1 right-1 text-[8px] bg-gold text-[#0D0D0D] px-1 rounded font-bold">
                    Cover
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-1 left-1 w-5 h-5 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={10} className="text-white" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Links */}
      <div className="bg-[#111] border border-[#1A1A1A] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-text-primary font-playfair">الروابط</h2>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs text-text-muted mb-1.5 font-dm">رابط GitHub</label>
            <input
              type="url"
              value={data.github_url}
              onChange={(e) => update('github_url', e.target.value)}
              className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
              placeholder="https://"
            />
          </div>
          <div>
            <label className="block text-xs text-text-muted mb-1.5 font-dm">رابط الموقع المباشر</label>
            <input
              type="url"
              value={data.live_url}
              onChange={(e) => update('live_url', e.target.value)}
              className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2.5 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
              placeholder="https://"
            />
          </div>
        </div>
      </div>

      {/* Tools */}
      <div className="bg-[#111] border border-[#1A1A1A] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-text-primary font-playfair">الأدوات المستخدمة</h2>

        <div className="flex gap-2">
          <input
            value={toolInput}
            onChange={(e) => setToolInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addTool(toolInput);
              }
            }}
            list="tool-list"
            className="flex-1 bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2 text-sm text-text-primary font-dm outline-none focus:border-gold/60"
            placeholder="ابحث أو أضف أداة..."
          />
          <button
            type="button"
            onClick={() => addTool(toolInput)}
            className="px-4 py-2 rounded-lg bg-gold/10 text-gold text-sm font-dm hover:bg-gold/20 transition-colors"
          >
            إضافة
          </button>
          <datalist id="tool-list">
            {TOOL_OPTIONS.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </div>

        <div className="flex flex-wrap gap-2">
          {TOOL_OPTIONS.map((tool) => {
            const selected = data.tools.includes(tool);
            return (
              <button
                key={tool}
                type="button"
                onClick={() => (selected ? removeTool(tool) : addTool(tool))}
                className={`text-xs rounded-full px-3 py-1.5 border transition-colors font-dm ${
                  selected
                    ? 'bg-gold/10 text-gold border-gold/30'
                    : 'text-text-muted border-[#1A1A1A] hover:border-gold/30 hover:text-gold'
                }`}
              >
                {tool}
              </button>
            );
          })}
        </div>

        {data.tools.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {data.tools.map((tool) => (
              <span
                key={tool}
                className="flex items-center gap-1 text-xs bg-gold/10 text-gold rounded-full px-3 py-1 font-dm"
              >
                {tool}
                <button type="button" onClick={() => removeTool(tool)} className="hover:text-red-400">
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Toggles */}
      <div className="bg-[#111] border border-[#1A1A1A] rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-text-primary font-playfair">الإعدادات</h2>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-text-primary font-dm">نشر المشروع</div>
            <div className="text-xs text-text-muted font-dm">يظهر على الموقع فوراً</div>
          </div>
          <button
            type="button"
            onClick={() => update('is_published', !data.is_published)}
            className={`w-12 h-6 rounded-full transition-colors ${
              data.is_published ? 'bg-gold' : 'bg-[#1A1A1A]'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                data.is_published ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-text-primary font-dm">مشروع مميز</div>
            <div className="text-xs text-text-muted font-dm">يظهر بحجم أكبر في الشبكة</div>
          </div>
          <button
            type="button"
            onClick={() => update('is_featured', !data.is_featured)}
            className={`w-12 h-6 rounded-full transition-colors ${
              data.is_featured ? 'bg-gold' : 'bg-[#1A1A1A]'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                data.is_featured ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-lg bg-gold text-[#0D0D0D] font-semibold text-sm font-dm hover:bg-gold/90 disabled:opacity-50 transition-colors"
        >
          {saving ? 'جارٍ الحفظ...' : initial?.id ? 'تحديث المشروع' : 'حفظ المشروع'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 rounded-lg border border-[#1A1A1A] text-text-muted text-sm font-dm hover:text-text-primary transition-colors"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
}
