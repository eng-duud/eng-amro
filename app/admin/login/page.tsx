'use client';

import { useState, type FormEvent } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await signIn('admin-password', {
      password,
      redirect: false,
    });

    if (res?.ok) {
      router.push('/admin');
    } else {
      setError('كلمة المرور غير صحيحة');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-[#111] border border-[#1A1A1A] rounded-2xl p-8 space-y-6"
      >
        <div className="text-center">
          <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <Lock size={24} className="text-gold" />
          </div>
          <h1 className="text-xl font-bold text-text-primary font-playfair">تسجيل الدخول</h1>
          <p className="text-sm text-text-muted mt-1 font-dm">لوحة تحكم المسؤول</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="block text-xs text-text-muted font-dm">
            كلمة المرور
          </label>
          <div className="relative">
            <input
              id="password"
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className="w-full bg-[#0D0D0D] border border-[#1A1A1A] rounded-lg px-4 py-2.5 pr-10 text-sm text-text-primary font-dm outline-none transition-colors focus:border-gold/60"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-gold"
            >
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-400 bg-red-400/10 rounded-lg px-3 py-2 font-dm">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-gold text-[#0D0D0D] font-semibold text-sm font-dm transition-all hover:bg-gold/90 disabled:opacity-50"
        >
          {loading ? 'جارٍ التحقق...' : 'دخول'}
        </button>
      </form>
    </main>
  );
}
