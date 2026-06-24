'use client';

import { useRef, useState, useCallback, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Physics, useBox, usePlane } from '@react-three/cannon';
import { ContactShadows, Text, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import * as THREE from 'three';

// ─── الإعدادات الثابتة ───
const GOLD = '#C9A96E';
const DARK = '#0D0D0D';
// أبعاد المفتاح: عرض × ارتفاع × عمق
const KEY_W = 0.7;
const KEY_H = 0.12;
const KEY_D = 0.7;
// عدد المفاتيح الظاهرة في الخلفية
const KEY_COUNT = 25;
// مساحة انتشار المفاتيح
const SPREAD = 5;

// تسميات المفاتيح (الصفوف العلوية للوحة المفاتيح)
const LABELS = [
  '1','2','3','4','5','6','7','8','9','0','-','=',
  'Q','W','E','R','T','Y','U','I','O','P','[',']','\\',
  'A','S','D','F','G','H','J','K','L',';','\'',
  'Z','X','C','V','B','N','M',',','.','/',
];

// ─── أنواع البيانات ───
interface KeyData {
  id: number;
  label: string;
  position: [number, number, number];
  rotation: [number, number, number];
}

/**
 * توليد بيانات عشوائية للمفاتيح
 * توزع المفاتيح بشكل عشوائي داخل مساحة SPREAD
 */
function generateKeys(count: number): KeyData[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    label: LABELS[i % LABELS.length],
    position: [
      (Math.random() - 0.5) * SPREAD,
      (Math.random() - 0.5) * SPREAD + 1,
      (Math.random() - 0.5) * 3 - 1,
    ] as [number, number, number],
    rotation: [
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4,
    ] as [number, number, number],
  }));
}

// ─── الجدران الحدودية غير المرئية ───
/**
 * جدار واحد (سطح مستو) للحدود الفيزيائية
 * mass = 0 يعني جسم ثابت لا يتأثر بالجاذبية
 */
function BoundaryWall({
  position,
  rotation,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  const [ref] = usePlane<THREE.Mesh>(() => ({
    mass: 0,
    position,
    rotation,
  }));
  return <mesh ref={ref} visible={false} />;
}

/**
 * 6 جدران تشكّل صندوقاً يحوي المفاتيح
 * تمنع المفاتيح من الخروج عن نطاق الشاشة
 */
function BoundaryWalls() {
  const walls: Array<{ position: [number, number, number]; rotation: [number, number, number] }> =
    useMemo(
      () => [
        { position: [0, -SPREAD / 2, 0], rotation: [-Math.PI / 2, 0, 0] },
        { position: [0, SPREAD / 2, 0], rotation: [Math.PI / 2, 0, 0] },
        { position: [-SPREAD / 2, 0, 0], rotation: [0, Math.PI / 2, 0] },
        { position: [SPREAD / 2, 0, 0], rotation: [0, -Math.PI / 2, 0] },
        { position: [0, 0, -4], rotation: [0, 0, 0] },
        { position: [0, 0, 2], rotation: [0, Math.PI, 0] },
      ],
      [],
    );

  return walls.map((w, i) => <BoundaryWall key={i} {...w} />);
}

// ─── مكون المفتاح الفردي مع الفيزياء والسحب ───
function FloatingKey({ data }: { data: KeyData }) {
  // إنشاء جسم فيزيائي صندوقي الشكل
  const [ref, api] = useBox<THREE.Mesh>(() => ({
    mass: 0.5,
    position: data.position,
    rotation: data.rotation,
    args: [KEY_W, KEY_H, KEY_D],
    linearDamping: 0.2,
    angularDamping: 0.3,
  }));

  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragPlane = useRef(new THREE.Plane());

  // قراءة حالة الكاميرا والمؤشر من R3F
  const camera = useThree((s) => s.camera);
  const pointer = useThree((s) => s.pointer);
  const raycaster = useThree((s) => s.raycaster);

  // عند رفع المؤشر في أي مكان — ننهي السحب
  useEffect(() => {
    if (!dragging) return;
    const handleUp = () => setDragging(false);
    window.addEventListener('pointerup', handleUp);
    return () => window.removeEventListener('pointerup', handleUp);
  }, [dragging]);

  // بدء السحب: إنشاء مستوى افتراضي عند نقطة النقر عمودياً على الكاميرا
  const handlePointerDown = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setDragging(true);
      const normal = new THREE.Vector3();
      camera.getWorldDirection(normal);
      dragPlane.current.setFromNormalAndCoplanarPoint(normal, e.point);
      api.angularVelocity.set(0, 0, 0);
    },
    [camera, api],
  );

  // أثناء السحب: توجيه المفتاح نحو المؤشر عبر التحكم بالسرعة
  useFrame(() => {
    if (!dragging || !ref.current) return;

    raycaster.setFromCamera(pointer, camera);
    const target = new THREE.Vector3();
    const hit = raycaster.ray.intersectPlane(dragPlane.current, target);

    if (hit) {
      const pos = ref.current.position;
      api.velocity.set(
        (target.x - pos.x) * 8,
        (target.y - pos.y) * 8,
        (target.z - pos.z) * 8,
      );
      api.angularVelocity.set(0, 0, 0);
    }
  });

  const isActive = hovered || dragging;

  return (
    <mesh
      ref={ref}
      castShadow
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onPointerDown={handlePointerDown}
    >
      <boxGeometry args={[KEY_W, KEY_H, KEY_D]} />
      <meshStandardMaterial
        color={isActive ? GOLD : '#1e1e1e'}
        metalness={0.3}
        roughness={0.7}
        emissive={isActive ? GOLD : '#000000'}
        emissiveIntensity={hovered ? 0.2 : dragging ? 0.4 : 0}
      />
      <Text
        position={[0, 0.08, 0]}
        fontSize={0.09}
        color={isActive ? '#1a1a1a' : '#888888'}
        anchorX="center"
        anchorY="middle"
      >
        {data.label}
      </Text>
    </mesh>
  );
}

// ─── المشهد الداخلي (يُستعمل داخل <Canvas>) ───
function Scene() {
  // توليد المفاتيح مرة واحدة فقط
  const keys = useMemo(() => generateKeys(KEY_COUNT), []);

  return (
    <>
      {/* الإضاءة المحيطة الخافتة */}
      <ambientLight intensity={0.4} />

      {/* ضوء اتجاهي ذهبي يخلق ظلالاً */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={1}
        color={GOLD}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />

      {/* إضاءة نقطية ذهبية من الخلف */}
      <pointLight position={[-4, 6, -4]} intensity={0.3} color={GOLD} />
      <pointLight position={[0, -4, 0]} intensity={0.15} color={GOLD} />

      {/* محرك الفيزياء: جاذبية خفيفة، تصادمات مرنة */}
      <Physics
        gravity={[0, -2, 0]}
        allowSleep
        iterations={5}
        size={20}
        defaultContactMaterial={{
          friction: 0.3,
          restitution: 0.5,
        }}
      >
        {keys.map((key) => (
          <FloatingKey key={key.id} data={key} />
        ))}
        <BoundaryWalls />
      </Physics>

      {/* ظلال تلامسية ناعمة تحت المفاتيح */}
      <ContactShadows
        position={[0, -3.5, 0]}
        opacity={0.4}
        scale={14}
        blur={3}
        far={5}
        resolution={256}
      />

      {/* تحسين الأداء التلقائي (يخفض DPR عند انخفاض الإطارات) */}
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </>
  );
}

// ─── المكون الأساسي المصدر ───
/**
 * KeyboardBackground
 *
 * خلفية تفاعلية ثلاثية الأبعاد تعرض مفاتيح لوحة مفاتيح عائمة
 * مع فيزياء واقعية وسحب بالماوس/اللمس.
 *
 * @param fixed - true (افتراضي) لتثبيت ملء الشاشة، false للحشو النسبي داخل حاوية
 *
 * الاستخدام:
 * ```tsx
 * import KeyboardBackground from '@/components/KeyboardBackground';
 *
 * // كخلفية كاملة
 * <KeyboardBackground />
 *
 * // داخل قسم محدد (fixed=false)
 * <section className="relative h-screen">
 *   <KeyboardBackground fixed={false} />
 *   <div className="relative z-10">...</div>
 * </section>
 * ```
 */
export default function KeyboardBackground({ fixed = true }: { fixed?: boolean }) {
  useEffect(() => {
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
      const msg = typeof args[0] === 'string' ? args[0] : '';
      if (msg.includes('Clock: This module has been deprecated')) return;
      originalWarn.apply(console, args);
    };
    return () => { console.warn = originalWarn; };
  }, []);

  return (
    <div
      style={{
        position: fixed ? 'fixed' : 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: fixed ? -10 : 0,
      }}
    >
      <Canvas
        shadows="percentage"
        dpr={[0.5, 1.5]}
        camera={{ position: [0, 0, 7], fov: 50, near: 0.1, far: 20 }}
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(DARK);
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
