# وثيقة متطلبات وخطة تنفيذ مشروع موقع محفظة أعمال (Portfolio Website Requirements and Execution Plan)

## 1. المقدمة (Introduction)

تهدف هذه الوثيقة إلى تحديد المتطلبات الوظيفية وغير الوظيفية، بالإضافة إلى خطة تنفيذ مفصلة لإنشاء موقع محفظة أعمال احترافي للمطور **عمرو خالد الجمل**. يعكس الموقع شغفه العميق بالبرمجة وقدرته على تحويل هذا الشغف إلى حلول تقنية عالية الدقة تنظم أعمال أصحاب المشاريع، مع التركيز على الكفاءة، التطوير الذاتي المستمر، والتصميم الفاخر.

This document aims to define the functional and non-functional requirements, as well as a detailed execution plan for creating a professional portfolio website for a Full-Stack Developer. The project will be based on the exact specifications provided by the user, focusing on elegant design, high performance, and an exceptional user experience.

## 2. نظام التصميم (Design System)

### 2.1. النمط العام (Overall Style)

*   **النمط (Style):** داكن وأنيق (Dark Elegant) - مستوحى من كتالوجات العلامات التجارية الفاخرة.

### 2.2. الألوان (Colors)

*   **الخلفية الأساسية (Primary Background):** `#0D0D0D`
*   **السطح (Surface):** `#111111`
*   **اللون المميز (Accent - Gold):** `#C9A96E`
*   **النص الأساسي (Text Primary):** `#E8E8E8`
*   **النص الثانوي (Text Muted):** `#666666`
*   **الحدود (Border):** `#1A1A1A`

### 2.3. الخطوط (Fonts)

*   **العناوين (Headlines):** Playfair Display (Google Fonts)
*   **النص الأساسي وواجهة المستخدم (Body & UI):** DM Sans (Google Fonts)

### 2.4. وضع الليل/النهار (Dark/Light Mode)

*   دعم كامل عبر متغيرات CSS (CSS variables).
*   زر تبديل (toggle button) في شريط التنقل (navbar).

## 3. حزمة التقنيات (Tech Stack)

*   **إطار العمل (Framework):** Next.js 14 (App Router)
*   **التصميم (Styling):** Tailwind CSS
*   **قاعدة البيانات (Database):** Neon (PostgreSQL) مع Prisma ORM
*   **المصادقة (Auth):** NextAuth.js (credentials provider - كلمة مرور فقط Master Password، للمسؤول فقط)
*   **الرسوم ثلاثية الأبعاد والتحريك (3D & Animation):** Three.js لخلفية قسم البطل (Hero background)، Framer Motion لتحريكات التمرير (scroll animations).
*   **تحميل الصور (Image Upload):** Cloudinary
*   **جاهز للنشر (Deployment Ready):** Vercel

## 4. مخطط قاعدة البيانات (Database Schema - Neon/Prisma)

### 4.1. جدول: المشاريع (Table: projects)

*   `id` (uuid, مفتاح أساسي - primary key)
*   `title` (نص، مطلوب - text, required)
*   `short_description` (نص، مطلوب - text, required) - يظهر على بطاقة المشروع.
*   `full_description` (نص - text) - يظهر في صفحة تفاصيل المشروع.
*   `category_id` (uuid, مفتاح خارجي - foreign key to `categories` table)
*   `images` (مصفوفة نصية - text[]) - مصفوفة من عناوين URL لتخزين Cloudinary، الأول هو الغلاف.
*   `behance_url` (نص - text)
*   `dribbble_url` (نص - text)
*   `live_url` (نص - text)
*   `tools` (مصفوفة نصية - text[]) - مثال: ['Figma', 'Photoshop']
*   `is_published` (منطقي، افتراضي صحيح - boolean, default true)
*   `is_featured` (منطقي، افتراضي خاطئ - boolean, default false)
*   `created_at` (طابع زمني - timestamp)
*   `order_index` (عدد صحيح - integer) - للفرز اليدوي.
*   `clients_count` (عدد صحيح - integer) - عدد العملاء لهذا المشروع.

### 4.2. جدول: الفئات (Table: categories)

*   `id` (uuid, مفتاح أساسي - primary key)
*   `name` (نص، مطلوب، فريد - text, required, unique)
*   `slug` (نص، مطلوب، فريد - text, required, unique) - لإنشاء روابط URL نظيفة.
*   `created_at` (طابع زمني - timestamp)

### 4.3. جدول: الرسائل (Table: messages)

*   `id` (uuid, مفتاح أساسي - primary key)
*   `name` (نص، مطلوب - text, required)
*   `email` (نص، مطلوب - text, required)
*   `subject` (نص - text)
*   `body` (نص، مطلوب - text, required)
*   `is_read` (منطقي، افتراضي خاطئ - boolean, default false)
*   `created_at` (طابع زمني - timestamp)

## 5. صفحات الموقع العامة (Public Website Pages)

### 5.1. قسم البطل (Hero Section)

*   خلفية داكنة بملء الشاشة (`#0D0D0D`).
*   **خلفية لوحة المفاتيح التفاعلية (Interactive Keyboard Background):**
    *   بدلاً من الجسيمات التقليدية، يتم عرض مفاتيح كيبورد ثلاثية الأبعاد (3D Keys) مبعثرة بشكل أنيق في الخلفية.
    *   **التفاعل:** يمكن للمستخدم سحب المفاتيح، تحريكها، أو جعلها تصطدم ببعضها البعض باستخدام الماوس (أو اللمس على الجوال).
    *   **التقنية:** تنفيذها باستخدام React Three Fiber مع محرك فيزياء (Cannon.js) لضمان حركة واقعية.
    *   **اللون:** المفاتيح بلون داكن مع إضاءة ذهبية خفيفة (`#C9A96E`) عند التفاعل.
    *   **الأداء:** يتم تعطيل الفيزياء أو تبسيطها على الأجهزة الضعيفة لضمان سلاسة التصفح.
*   اسم المطور: **عمرو خالد الجمل** بخط Playfair Display، بحجم كبير (clamp 48px–80px).
*   عنوان فرعي: "Full-Stack Developer" أو "مهندس برمجيات".
*   شعار شخصي من سطر واحد.
*   زر دعوة لاتخاذ إجراء واحد (CTA): "شاهد أعمالي" - تمرير سلس إلى قسم الأعمال.
*   شريط تنقل ثابت (Sticky navbar): شعار (الأحرف الأولى)، روابط التنقل (أعمال، حول، اتصال)، زر تبديل الوضع الداكن/الفاتح.
*   Framer Motion: اسم المصمم يظهر تدريجياً من الأسفل عند التحميل.

### 5.2. قسم حول (About Section)

*   تخطيط من عمودين: يسار = صورة رمزية/فنية، يمين = نص.
*   فقرة سيرة ذاتية: "طالب شغوف جداً بالبرمجة والحاسوب، حاولت جاهداً استغلال هذا الشغف في إنتاج خدمات ومواقع وأنظمة بدقة عالية تنظم لأصحاب المشاريع أعمالهم. أسعى لتعلم المزيد والتطوير من الذات والحرص على تقديم الخدمة بكفاءة عالية. أؤمن بأن البرمجة ليست مجرد كتابة كود، بل هي فن حل المشكلات وبناء أدوات تساهم في نمو الأعمال. بفضل خلفيتي التقنية وشغفي الدائم بمواكبة أحدث التقنيات، أركز على بناء أنظمة برمجية متكاملة تتسم بالسرعة، الأمان، وسهولة الاستخدام، مع الحرص التام على أدق التفاصيل التي تضمن استدامة المشروع ونجاحه."
*   صف إحصائيات: سنتين من الخبرة، إجمالي المشاريع (ديناميكي)، إجمالي العملاء (مجموع العملاء من المشاريع).
*   Framer Motion: ظهور تدريجي عند التمرير.

### 5.3. قسم الأعمال (Works Section - id="works")

*   عنوان القسم بخط Playfair Display.
*   أزرار التصفية: الكل / [الفئات المضافة ديناميكياً من قاعدة البيانات].
*   تخطيط شبكي أو متداخل (Masonry or grid layout) (3 أعمدة لسطح المكتب، 2 للكمبيوتر اللوحي، 1 للجوال).
*   بطاقة المشروع (Project Card):
    *   صورة الغلاف تملأ البطاقة.
    *   عند التمرير (hover): تراكب ذهبي مع عنوان المشروع + الفئة + أيقونة سهم.
    *   المشاريع المميزة تظهر بحجم أكبر (عرض مزدوج).
    *   تحريك تصفية سلس مع Framer Motion layout animations.
*   النقر على البطاقة ينتقل إلى `/projects/[id]`.

### 5.4. صفحة تفاصيل المشروع (Project Detail Page - /projects/[id])

*   عنوان المشروع الكامل بخط Playfair Display.
*   شارة الفئة بلون ذهبي.
*   معرض الصور: صورة رئيسية كبيرة + صف صور مصغرة بالأسفل، انقر للتبديل.
*   نص الوصف الكامل.
*   الأدوات المستخدمة: شارات على شكل حبوب (pill badges).
*   روابط خارجية: GitHub, Live Site (تظهر فقط إذا كان الرابط موجوداً).
*   زر رجوع (Back button) → يعود إلى قسم الأعمال.
*   Framer Motion: الصور تظهر تدريجياً عند التمرير.

### 5.5. قسم المهارات (Skills Section)

*   **لا** أشرطة نسبة مئوية (تبدو غير احترافية).
*   تجميع الأدوات حسب التخصص:
    *   لغات البرمجة (Programming Languages): JavaScript, Python, TypeScript, Go, Rust
    *   أطر عمل الواجهة الأمامية (Frontend Frameworks): React, Next.js, Vue.js, Angular
    *   أطر عمل الواجهة الخلفية (Backend Frameworks): Node.js (Express), Django, Flask, Gin
    *   قواعد البيانات (Databases): PostgreSQL, MongoDB, MySQL, Redis
    *   أدوات DevOps: Docker, Kubernetes, AWS, Azure, GCP, Jenkins
    *   أخرى (Other): Git, GraphQL, REST APIs, CI/CD
*   عرض كشبكة أيقونات مع اسم الأداة أسفل كل أيقونة.
*   حد ذهبي خفيف عند التمرير.

### 5.6. قسم الاتصال (Contact Section - id="contact")

*   عنوان القسم: "اكتب لي رسالة" (أو "Write Me a Message").
*   حقول النموذج: الاسم (مطلوب)، البريد الإلكتروني (مطلوب)، الموضوع، الرسالة (مطلوب).
*   عند الإرسال: POST إلى `/api/contact` → يتم الإدراج في جدول `messages` باستخدام Prisma.
*   حالة النجاح: علامة صح متحركة، رسالة شكر.
*   حالة الخطأ: رسالة خطأ داخلية.
*   أسفل النموذج: روابط وسائل التواصل الاجتماعي (LinkedIn, Behance, Dribbble) كأزرار أيقونات.

## 6. لوحة تحكم المسؤول (Admin Dashboard - /admin)

### 6.1. المصادقة (Authentication)

*   `/admin/login` - نموذج بريد إلكتروني + كلمة مرور.
*   محمي بواسطة NextAuth middleware - إعادة توجيه إلى صفحة تسجيل الدخول إذا لم يكن المستخدم مصادقاً.
*   تستمر الجلسة عبر JWT.

### 6.2. تخطيط لوحة التحكم (Dashboard Layout)

*   شريط جانبي داكن (`#0D0D0D`) مع لمسة ذهبية على العنصر النشط.
*   عناصر الشريط الجانبي: المشاريع، الرسائل (مع شارة عدد الرسائل غير المقروءة)، الإعدادات، تسجيل الخروج.
*   منطقة المحتوى الرئيسية: خلفية فاتحة.

### 6.3. إدارة المشاريع (Projects Management - /admin/projects)

*   صف إحصائيات: إجمالي المشاريع، المنشورة، الرسائل الجديدة.
*   جدول: اسم المشروع | الفئة | الحالة (منشور/مخفي) | الإجراءات.
*   الإجراءات لكل صف: تبديل الرؤية (أيقونة عين)، تعديل (أيقونة قلم)، حذف (أيقونة سلة المهملات مع نافذة تأكيد).
*   زر "إضافة مشروع جديد" (Add New Project) → `/admin/projects/new`.

### 6.4. إضافة/تعديل مشروع (Add/Edit Project - /admin/projects/new and /admin/projects/[id]/edit)

حقول النموذج:
1.  اسم المشروع (مطلوب).
2.  قائمة منسدلة للفئة (يتم جلبها ديناميكياً من جدول الفئات).
3.  وصف قصير (مطلوب، بحد أقصى 120 حرفاً، عداد أحرف مباشر).
4.  وصف كامل (مربع نص، لصفحة تفاصيل المشروع).
5.  تحميل الصور:
    *   منطقة سحب وإفلات + انقر للاختيار.
    *   تحميل ما يصل إلى 5 صور إلى Cloudinary.
    *   معاينات مصغرة أسفل منطقة التحميل.
    *   الصورة الأولى = الغلاف (معنونة بـ "Cover").
    *   سحب لإعادة ترتيب الصور.
6.  الروابط (جميعها اختيارية): رابط GitHub, رابط الموقع المباشر.
7.  الأدوات المستخدمة: محدد قابل للنقر على شكل حبوب من قائمة محددة مسبقاً + خيار "إضافة مخصص".
    *   المحدد مسبقاً: JavaScript, Python, TypeScript, Go, Rust, React, Next.js, Vue.js, Angular, Node.js, Express, Django, Flask, Gin, PostgreSQL, MongoDB, MySQL, Redis, Docker, Kubernetes, AWS, Azure, GCP, Jenkins, Git, GraphQL, REST APIs, CI/CD.
8.  أزرار تبديل الإعدادات:
    *   نشر المشروع (يظهر على الموقع فوراً).
    *   تمييز المشروع (يظهر بحجم أكبر، في أعلى الشبكة).
*   زر حفظ (Save button) → يقوم بالتحديث/الإدراج باستخدام Prisma، ويعيد التوجيه إلى قائمة المشاريع.

### 6.5. الرسائل (Messages - /admin/messages)

*   تخطيط من لوحتين: يسار = قائمة الرسائل، يمين = تفاصيل الرسالة.
*   عنصر قائمة الرسائل: اسم المرسل، البريد الإلكتروني، التاريخ، معاينة السطر الأول، نقطة غير مقروءة.
*   الرسائل غير المقروءة مميزة بحد ذهبي.
*   النقر على رسالة: يتم وضع علامة "مقروءة"، ويعرض التفاصيل الكاملة في اللوحة اليمنى.
*   لوحة التفاصيل: الاسم، البريد الإلكتروني، التاريخ + الوقت، الموضوع، نص الرسالة الكامل، زر "الرد عبر البريد الإلكتروني" (رابط mailto).
*   زر حذف (Delete button) مع تأكيد.

## 7. المتطلبات العامة (General Requirements)

*   **استجابة كاملة (Fully responsive):** تصميم يعتمد على الجوال أولاً (mobile-first)، نقاط توقف (breakpoints) عند 640px, 768px, 1024px, 1280px.
*   **دعم RTL:** يجب أن يعمل الموقع بشكل صحيح مع النص العربي (استخدام `dir="auto"` عند الحاجة).
*   **انتقالات صفحات سلسة (Smooth page transitions):** باستخدام Framer Motion.
*   **الصور:** جميع الصور تستخدم مكون `<Image>` من Next.js مع placeholder ضبابي (blur placeholder).
*   **تحسين محركات البحث (SEO):** بيانات وصفية (metadata)، علامات Open Graph، خريطة الموقع (sitemap).
*   **متغيرات البيئة (Environment variables):** `DATABASE_URL` (لـ Neon), `CLOUDINARY_URL`, `NEXTAUTH_SECRET`, `ADMIN_PASSWORD_HASH`.
*   **هياكل التحميل (Loading skeletons):** لجميع الأقسام التي يتم جلب البيانات منها.
*   **حالات فارغة (Empty states):** إذا لم تكن هناك مشاريع بعد، عرض بطاقة placeholder مع "قريباً" (Coming Soon).
*   **مشاريع أولية (Initial Projects):**
    1. نظام إدارة المياه والفوترة.
    2. نظام إدارة عيادات الأسنان.
    3. متجر إلكتروني متكامل.

## 8. هيكل الملفات (File Structure)

```
/app
  /page.tsx                  ← public home (Hero + About + Works + Skills + Contact)
  /projects/[id]/page.tsx    ← project detail
  /admin
    /login/page.tsx
    /projects/page.tsx
    /projects/new/page.tsx
    /projects/[id]/edit/page.tsx
    /messages/page.tsx
/components
  /public
    Hero.tsx, About.tsx, Works.tsx, ProjectCard.tsx, Skills.tsx, Contact.tsx, Navbar.tsx
  /admin
    Sidebar.tsx, ProjectForm.tsx, MessagePanel.tsx
/lib
  prisma.ts, auth.ts
/api
  /contact/route.ts
  /auth/[...nextauth]/route.ts
```

## 9. خطة التنفيذ المقترحة (Proposed Execution Plan)

1.  **إعداد المشروع الأولي (Initial Project Setup):**
    *   إنشاء هيكل المشروع باستخدام Next.js.
    *   تثبيت التبعيات (dependencies) مثل Tailwind CSS, NextAuth.js, Three.js, Framer Motion, Prisma Client.
    *   تهيئة Neon (قاعدة البيانات) و Prisma ORM.
    *   تهيئة Cloudinary لرفع وتخزين الصور.
    *   تهيئة NextAuth.js للمصادقة.
2.  **تطوير الواجهة الأمامية (Frontend Development):**
    *   تطبيق نظام التصميم (الألوان، الخطوط، الوضع الداكن/الفاتح).
    *   بناء شريط التنقل (Navbar).
    *   تطوير قسم البطل (Hero Section) وتطوير **خلفية لوحة المفاتيح التفاعلية** باستخدام Three.js و Cannon.js.
    *   تطوير قسم حول (About Section).
    *   تطوير قسم الأعمال (Works Section) مع التصفية الديناميكية للفئات والرسوم المتحركة، وعرض المشاريع البرمجية.
    *   تطوير صفحة تفاصيل المشروع (Project Detail Page) مع عرض تفاصيل تقنية مثل التقنيات المستخدمة وروابط المستودعات (GitHub).
    *   تطوير قسم المهارات (Skills Section) لعرض اللغات، الأطر، والأدوات البرمجية.
    *   تطوير قسم الاتصال (Contact Section) مع نموذج الإرسال.
3.  **تطوير لوحة تحكم المسؤول (Admin Dashboard Development) والواجهة الخلفية (Backend Development) وإدارة الفئات:
    *   إنشاء واجهات برمجة التطبيقات (APIs) لإدارة المشاريع والفئات والرسائل باستخدام Prisma.
    *   تطوير واجهة إدارة الفئات (CRUD operations for categories).**
    *   بناء صفحة تسجيل الدخول للمسؤول (`/admin/login`).
    *   تطبيق حماية المسارات باستخدام NextAuth middleware.
    *   تصميم تخطيط لوحة التحكم (Dashboard Layout) مع الشريط الجانبي.
    *   تطوير إدارة المشاريع (Projects Management) (عرض، إضافة، تعديل، حذف).
    *   تطوير إدارة الرسائل (Messages Management) (عرض، تحديد كمقروءة، حذف).
4.  **الميزات العامة والتحسينات (General Features & Enhancements):**
    *   ضمان الاستجابة الكاملة لجميع أحجام الشاشات.
    *   تطبيق دعم RTL للنص العربي.
    *   تنفيذ انتقالات الصفحات السلسة باستخدام Framer Motion.
    *   تحسين الصور باستخدام مكون `<Image>` من Next.js.
    *   تطبيق تحسينات SEO (metadata, Open Graph, sitemap).
    *   إعداد متغيرات البيئة.
    *   إضافة هياكل التحميل والحالات الفارغة.
5.  **النشر والاختبار (Deployment & Testing):**
    *   نشر التطبيق على Vercel.
    *   إجراء اختبارات شاملة لضمان الوظائف والأداء وتجربة المستخدم.
    *   اختبار التوافقية عبر المتصفحات والأجهزة المختلفة.

## 10. الخطوات التالية (Next Steps)

بعد مراجعة هذه الوثيقة والموافقة عليها، يمكننا البدء في تنفيذ المشروع وفقاً للخطة الموضحة. سيتم تقسيم كل مرحلة إلى مهام أصغر لضمان التقدم الفعال والمراقبة المستمرة.

After reviewing and approving this document, we can proceed with the project implementation according to the outlined plan. Each phase will be broken down into smaller tasks to ensure efficient progress and continuous monitoring.
