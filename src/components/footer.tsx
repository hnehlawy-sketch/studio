import Link from 'next/link';
import { AmanAILogo } from './icons';
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <AmanAILogo className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg">Aman AI Solutions</span>
            </Link>
            <p className="mt-4 text-sm text-foreground/60">
              حلول ذكاء اصطناعي مبتكرة لمستقبل أكثر ذكاءً.
            </p>
            <div className="mt-6 flex space-x-4">
              <a
                href="#"
                className="text-foreground/60 hover:text-primary"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-foreground/60 hover:text-primary"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-foreground/60 hover:text-primary"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold tracking-wider text-foreground">
              الشركة
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-foreground/60 hover:text-primary"
                >
                  من نحن
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="text-sm text-foreground/60 hover:text-primary"
                >
                  خدماتنا
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider text-foreground">
              الموارد
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/idea-generator"
                  className="text-sm text-foreground/60 hover:text-primary"
                >
                  مولد الأفكار
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-foreground/60 hover:text-primary"
                >
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider text-foreground">
              قانوني
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="#" className="text-sm text-foreground/60 hover:text-primary">
                  سياسة الخصوصية
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-foreground/60 hover:text-primary">
                  شروط الخدمة
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Aman AI Solutions. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
