'use client';

import Hero from '@/components/public/Hero';
import About from '@/components/public/About';
import Works from '@/components/public/Works';
import Skills from '@/components/public/Skills';
import Contact from '@/components/public/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="border-t border-[#1A1A1A]/50 my-8" />
      </div>
      <About />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="border-t border-[#1A1A1A]/50 my-8" />
      </div>
      <Works />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="border-t border-[#1A1A1A]/50 my-8" />
      </div>
      <Skills />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="border-t border-[#1A1A1A]/50 my-8" />
      </div>
      <Contact />
    </main>
  );
}
