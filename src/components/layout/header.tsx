'use client';

import Link from 'next/link';
import { Cloud, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import React, { useEffect, useState } from 'react';

const navLinks = [
  { href: '#products', label: 'Products' },
  { href: '#testimonials', label: 'Testimonials' },
];

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Cloud className="h-6 w-6 text-primary" />
            <span className="font-bold">CloudLeap</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          {isMounted && (
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <Link href="/" className="flex items-center" onClick={() => setIsOpen(false)}>
                  <Cloud className="h-6 w-6 text-primary" />
                  <span className="ml-2 font-bold">CloudLeap</span>
                </Link>
                <div className="mt-8 flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <Link href="/" className="flex items-center space-x-2 md:hidden">
            <Cloud className="h-6 w-6 text-primary" />
            <span className="font-bold">CloudLeap</span>
          </Link>
          <nav className="flex items-center">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Request a Consultation
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
