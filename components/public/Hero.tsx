'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import KeyboardBackground from '@/components/KeyboardBackground';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* 3D Keyboard Background */}
      <KeyboardBackground fixed={false} />

      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/60 via-transparent to-[#0D0D0D]/80 z-[1]" />

      {/* Content */}
      <div className="relative z-[2] text-center px-4 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gold text-sm tracking-[0.3em] mb-4 font-dm"
        >
          FULL-STACK DEVELOPER
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[clamp(2.5rem,5vw,5rem)] leading-[1.1] font-bold text-text-primary font-playfair mb-6"
        >
          عمرو خالد
          <br />
          <span className="text-gold">الجمل</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-text-muted text-lg max-w-xl mx-auto mb-10 leading-relaxed font-dm"
        >
          مهندس برمجيات أحول شغفي بالبرمجة إلى حلول تقنية أنيقة وعالية الدقة
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <a
            href="#works"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gold text-[#0D0D0D] font-semibold text-sm transition-all hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/20 font-dm"
          >
            شاهد أعمالي
            <ArrowDown size={16} />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2]"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-[#1A1A1A] flex items-start justify-center pt-2"
        >
          <div className="w-1 h-1.5 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
