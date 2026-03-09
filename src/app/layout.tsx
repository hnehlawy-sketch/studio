import type { Metadata } from 'next';
import { Tajawal } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from "@/components/ui/toaster"

const tajawal = Tajawal({ 
  subsets: ['arabic', 'latin'], 
  weight: ['300', '400', '500', '700', '800'],
  display: 'swap',
  variable: '--font-sans' 
});

export const metadata: Metadata = {
  title: 'AI Aman | أمان للحلول التقنية',
  description:
    'نحن مطورون للحلول التقنية، ونسعى لنكون سبّاقين في عالم التكنولوجيا من خلال دمج أحدث الابتكارات لخدمة سوريا والعالم.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased selection:bg-primary selection:text-white',
          tajawal.variable
        )}
      >
        <div className="relative flex min-h-dvh flex-col bg-background">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
