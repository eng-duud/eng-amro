import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/theme';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

const dmSans = DM_Sans({
  variable: '--font-dm',
  subsets: ['latin'],
  axes: ['opsz'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'عمرو خالد الجمل | Full-Stack Developer',
  description:
    'مهندس برمجيات أحول شغفي بالبرمجة إلى حلول تقنية أنيقة وعالية الدقة',
  openGraph: {
    title: 'عمرو خالد الجمل | Full-Stack Developer',
    description:
      'مهندس برمجيات أحول شغفي بالبرمجة إلى حلول تقنية أنيقة وعالية الدقة',
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${dmSans.variable} ${playfair.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#0D0D0D] text-[#E8E8E8] antialiased">
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
