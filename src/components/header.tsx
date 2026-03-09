'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AmanAILogo } from '@/components/icons';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Menu, ExternalLink, Globe } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import React from 'react';

const navLinks = [
  { href: '/about', label: 'من نحن' },
  { href: '/#solutions', label: 'حلولنا التقنية' },
  { href: '/#products', label: 'منتجاتنا' },
  { href: '/contact', label: 'تواصل معنا' },
];

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-black/70 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
      <div className="container flex h-20 items-center">
        <div className="mr-auto flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2 rtl:space-x-reverse">
            <AmanAILogo className="h-8 w-8 text-primary" />
            <span className="hidden font-bold text-2xl tracking-wider sm:inline-block">
              AI <span className="font-light text-white">Aman</span>
            </span>
          </Link>
        </div>
        <nav className="hidden items-center space-x-8 rtl:space-x-reverse md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn('text-gray-300 hover:text-white transition-colors text-sm font-medium', {
                'text-white font-semibold': pathname === link.href,
              })}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2 rtl:space-x-reverse">
          <Button variant="ghost" size="icon" disabled>
            <Globe className="h-5 w-5" />
            <span className="sr-only">Language</span>
          </Button>

          <Button asChild className="hidden sm:inline-flex bg-white text-black hover:bg-gray-200">
            <a
              href="https://chat.ai-aman.online"
              target="_blank"
              rel="noopener noreferrer"
              className='font-bold'
            >
              <span>ابدأ المحادثة مجاناً</span>
              <ExternalLink className="mr-2 h-4 w-4" />
            </a>
          </Button>

          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background border-l border-gray-800">
                <SheetHeader>
                  <Link
                    href="/"
                    className="flex items-center space-x-2 rtl:space-x-reverse"
                    onClick={() => setIsSheetOpen(false)}
                  >
                    <AmanAILogo className="h-8 w-8 text-primary" />
                    <span className="font-bold text-2xl">AI <span className="font-light text-white">Aman</span></span>
                  </Link>
                </SheetHeader>
                <div className="mt-8 flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsSheetOpen(false)}
                      className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer" className="block px-3 py-2 text-base font-bold text-primary hover:text-white hover:bg-gray-800 rounded-md">
                    جرب Chat Aman AI
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
