'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Skill {
  name: string;
  icon: string;
}

interface SkillGroup {
  title: string;
  skills: Skill[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'لغات البرمجة',
    skills: [
      { name: 'JavaScript', icon: '🟨' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'Python', icon: '🐍' },
      { name: 'Go', icon: '🔵' },
      { name: 'Rust', icon: '🦀' },
    ],
  },
  {
    title: 'أطر الواجهة الأمامية',
    skills: [
      { name: 'React', icon: '⚛️' },
      { name: 'Next.js', icon: '▲' },
      { name: 'Vue.js', icon: '💚' },
      { name: 'Angular', icon: '🔴' },
    ],
  },
  {
    title: 'أطر الواجهة الخلفية',
    skills: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express', icon: '⚡' },
      { name: 'Django', icon: '🎯' },
      { name: 'Flask', icon: '🌶️' },
    ],
  },
  {
    title: 'قواعد البيانات',
    skills: [
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'MySQL', icon: '🐬' },
      { name: 'Redis', icon: '🔴' },
    ],
  },
  {
    title: 'DevOps',
    skills: [
      { name: 'Docker', icon: '🐳' },
      { name: 'Kubernetes', icon: '⚙️' },
      { name: 'AWS', icon: '☁️' },
      { name: 'CI/CD', icon: '🔄' },
    ],
  },
  {
    title: 'أخرى',
    skills: [
      { name: 'Git', icon: '📦' },
      { name: 'GraphQL', icon: '◈' },
      { name: 'REST APIs', icon: '🔗' },
      { name: 'Figma', icon: '🎨' },
    ],
  },
];

function SkillItem({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-[#1A1A1A] bg-[#111] transition-all duration-300 hover:border-gold/50 hover:shadow-md hover:shadow-gold/5"
    >
      <span className="text-2xl">{skill.icon}</span>
      <span className="text-xs text-text-muted font-dm text-center group-hover:text-gold transition-colors">
        {skill.name}
      </span>
    </motion.div>
  );
}

function SkillGroupCard({ group, groupIndex }: { group: SkillGroup; groupIndex: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
    >
      <h3 className="text-gold text-sm font-semibold mb-4 font-playfair text-center">
        {group.title}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {group.skills.map((skill, i) => (
          <SkillItem key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 md:py-32 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-gold text-xs tracking-[0.3em] font-dm">SKILLS</span>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-3 font-playfair">
          مهاراتي
        </h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
      </motion.div>

      {/* Skills grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {SKILL_GROUPS.map((group, i) => (
          <SkillGroupCard key={group.title} group={group} groupIndex={i} />
        ))}
      </div>
    </section>
  );
}
