'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#updates', label: 'Update Harian' },
  { href: '/outlook', label: 'Outlook' },
  { href: '/#tools', label: 'Tools' },
  { href: '/#contact', label: 'Kontak' },
];

export default function Header() {
  const [isSheetOpen, setSheetOpen] = useState(false);
  const pathname = usePathname();

  const handleLinkClick = () => {
    setSheetOpen(false);
  };
  
  const getLinkHref = (href: string) => {
    // For direct page links like /outlook, use them as is.
    if (!href.includes('#')) {
      return href;
    }
    // If we are on the homepage, use the hash directly for smooth scrolling.
    // Otherwise, construct a full path to the homepage section.
    if (pathname === '/') {
        return href.substring(1); // Returns '#updates', '#tools', etc.
    }
    return href; // Returns '/#updates', '/#tools', etc.
  }

  return (
    <header className="sticky top-4 z-50 mx-auto w-[95%] max-w-7xl rounded-2xl border border-border/20 bg-background/80 shadow-lg backdrop-blur-lg supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold font-headline text-lg text-primary">EksKa Investment</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={getLinkHref(link.href)}
                className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[240px] p-4">
                 <div className="flex items-center justify-between mb-6">
                    <Link href="/" onClick={handleLinkClick}>
                      <span className="font-bold font-headline text-lg text-primary">EksKa Investment</span>
                    </Link>
                  </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={getLinkHref(link.href)}
                      className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground"
                      onClick={handleLinkClick}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
