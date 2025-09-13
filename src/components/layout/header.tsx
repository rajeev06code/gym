'use client';

import Link from 'next/link';
import { Dumbbell, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useLeadModal } from '@/hooks/use-lead-modal';

const navLinks = [
  { href: '#classes', label: 'Classes' },
  { href: '#membership', label: 'Membership' },
  { href: '#trainers', label: 'Trainers' },
  { href: '#workout-tips', label: 'Workout Tips' },
  // { href: '#blog', label: 'Blog' },
];

const Header = () => {
  const { openModal } = useLeadModal();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <Dumbbell className="h-8 w-8 text-primary" />
          <span className="font-headline text-3xl font-bold">Apex Fitness</span>
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Button onClick={openModal}>
            Book Trial
          </Button>
        </nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <nav className="flex flex-col gap-6 pt-10">
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <Dumbbell className="h-8 w-8 text-primary" />
                  <span className="font-headline text-3xl font-bold">Apex Fitness</span>
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
                 <Button onClick={openModal} className="mt-4">
                    Book Trial
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
