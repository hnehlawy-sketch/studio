import Link from 'next/link';
import { AmanAILogo } from './icons';
import { Github, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <AmanAILogo className="w-8 h-8 text-primary" />
              <span className="font-bold text-2xl tracking-wider text-white">AI Aman</span>
            </Link>
            <p className="text-gray-500 leading-relaxed max-w-md">
              نحن نبني المستقبل خطوة بخطوة من خلال تمكين الأفراد والشركات بأحدث الحلول التقنية.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-500 hover:text-white transition-colors">الرئيسية</Link></li>
              <li><Link href="/about" className="text-gray-500 hover:text-white transition-colors">من نحن</Link></li>
              <li><Link href="/#solutions" className="text-gray-500 hover:text-white transition-colors">الحلول التقنية</Link></li>
              <li><Link href="/contact" className="text-gray-500 hover:text-white transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">المنتجات</h4>
            <ul className="space-y-2">
              <li><a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white transition-colors">Chat Aman AI ↗</a></li>
              <li><Link href="/idea-generator" className="text-gray-500 hover:text-white transition-colors">مولد الأفكار</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AI Aman (ai-aman.online). جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-5">
            {/* يمكنك تعديل الروابط التالية لاحقاً */}
            <a href="#" aria-label="Facebook" className="text-gray-600 hover:text-white"><Facebook className="w-5 h-5" /></a>
            <a href="#" aria-label="Instagram" className="text-gray-600 hover:text-white"><Instagram className="w-5 h-5" /></a>
            <a href="#" aria-label="X (Twitter)" className="text-gray-600 hover:text-white"><Twitter className="w-5 h-5" /></a>
            <a href="#" aria-label="Github" className="text-gray-600 hover:text-white"><Github className="w-5 h-5" /></a>
            <a href="#" aria-label="LinkedIn" className="text-gray-600 hover:text-white"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
