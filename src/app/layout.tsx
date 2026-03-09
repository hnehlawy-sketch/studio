import type { Metadata } from 'next';
import { Tajawal } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from "@/components/ui/toaster"

const tajawal = Tajawal({ 
  subsets: ['arabic'], 
  weight: ['300', '400', '500', '700', '800'],
  variable: '--font-sans' 
});

export const metadata: Metadata = {
  title: 'AI Aman | أمان للذكاء الاصطناعي',
  description:
    'نهتم بتطوير وتقديم الحلول التقنية والتطبيقات الخاصة بالذكاء الصناعي ومجالاته وادخاله في كافة مناحي الحياة العملية.',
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
