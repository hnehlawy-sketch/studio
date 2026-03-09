'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AmanLogo } from '@/components/icons';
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
    <header className="fixed top-0 z-50 w-full bg-background/80 backdrop-blur-lg border-b border-border transition-all duration-300">
      <div className="container flex h-20 items-center">
        <div className="mr-auto flex items-center">
          <Link href="/" className="mr-6 flex items-center">
            <AmanLogo className="h-8 w-8" />
          </Link>
        </div>
        <nav className="hidden items-center space-x-8 rtl:space-x-reverse md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn('text-muted-foreground hover:text-foreground transition-colors text-sm font-medium', {
                'text-foreground font-semibold': pathname === link.href,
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

          <Button asChild className="hidden sm:inline-flex bg-primary text-primary-foreground hover:bg-primary/90">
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
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background border-l border-border">
                <SheetHeader>
                  <Link
                    href="/"
                    className="flex items-center"
                    onClick={() => setIsSheetOpen(false)}
                  >
                    <AmanLogo className="h-8 w-8" />
                  </Link>
                </SheetHeader>
                <div className="mt-8 flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsSheetOpen(false)}
                      className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <a href="https://chat.ai-aman.online" target="_blank" rel="noopener noreferrer" className="block px-3 py-2 text-base font-bold text-primary hover:text-primary/90 hover:bg-accent rounded-md">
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
