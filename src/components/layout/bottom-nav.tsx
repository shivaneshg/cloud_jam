
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface BottomNavProps {
  menuItems: {
    href: string;
    label: string;
    icon: LucideIcon;
  }[];
}

export function BottomNav({ menuItems }: BottomNavProps) {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-16 md:h-auto md:bottom-4 md:left-1/2 md:-translate-x-1/2 md:w-auto md:rounded-full">
      <div className="md:rounded-full bg-card/30 border border-border/30 backdrop-blur-lg md:px-4 shadow-lg">
        <div className="flex justify-around items-center h-full">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                href={item.href}
                key={item.href}
                className={cn(
                  'flex flex-col items-center justify-center text-center px-4 py-2 text-foreground/80 hover:text-primary transition-colors duration-200 w-full md:w-auto md:flex-row md:gap-2 md:rounded-full md:px-6 md:py-3',
                  isActive && 'text-primary'
                )}
              >
                <item.icon className="h-6 w-6 md:h-5 md:w-5" />
                <span className="text-xs md:text-sm font-medium">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
