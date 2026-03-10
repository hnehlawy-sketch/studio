
import Link from 'next/link';
import { AmanLogo } from './icons';
import { Github, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <AmanLogo className="w-8 h-8" />
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              نحن نبني المستقبل خطوة بخطوة من خلال تمكين الأفراد والشركات بأحدث الحلول التقنية.
            </p>
          </div>
          <div>
            <h4 className="text-foreground font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">الرئيسية</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">من نحن</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">تواصل معنا</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">شروط الاستخدام</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">سياسة الخصوصية</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-foreground font-bold mb-4">المنتجات</h4>
            <ul className="space-y-2">
              <li><a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">Chat Aman AI ↗</a></li>
              <li><Link href="/idea-generator" className="text-muted-foreground hover:text-foreground transition-colors">مولد الأفكار</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Aman (ai-aman.online). جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-5">
            {/* يمكنك تعديل الروابط التالية لاحقاً */}
            <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-foreground"><Facebook className="w-5 h-5" /></a>
            <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-foreground"><Instagram className="w-5 h-5" /></a>
            <a href="#" aria-label="X (Twitter)" className="text-muted-foreground hover:text-foreground"><Twitter className="w-5 h-5" /></a>
            <a href="#" aria-label="Github" className="text-muted-foreground hover:text-foreground"><Github className="w-5 h-5" /></a>
            <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

