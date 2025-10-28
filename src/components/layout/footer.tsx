
'use client';

import { Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

const socialLinks = [
  {
    href: 'https://chat.whatsapp.com/EjBGe8HYlWJ4NtpT7V9i0F?mode=ems_copy_t',
    icon: (
      <svg
        className="h-6 w-6"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.75 21.41 10.36 21.82 12.04 21.82C17.5 21.82 21.95 17.37 21.95 11.91C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.04 3.67C14.25 3.67 16.31 4.54 17.87 6.09C19.42 7.65 20.29 9.71 20.29 11.91C20.29 16.49 16.63 20.15 12.04 20.15C10.53 20.15 9.09 19.79 7.85 19.13L7.5 18.94L4.41 19.78L5.27 16.8L5.06 16.44C4.33 15.14 3.96 13.56 3.96 11.91C3.96 7.34 7.62 3.67 12.04 3.67ZM9.15 7.23C8.95 7.23 8.76 7.23 8.59 7.42C8.42 7.61 7.91 8.12 7.91 9.2C7.91 10.28 8.61 11.31 8.74 11.48C8.87 11.65 11.01 15.22 14.48 16.68C17.94 18.14 17.94 17.65 18.25 17.62C18.56 17.58 19.43 17.07 19.62 16.5C19.81 15.93 19.81 15.44 19.74 15.34C19.68 15.25 19.51 15.18 19.23 15.02C18.96 14.85 17.62 14.2 17.38 14.1C17.14 14.01 16.97 13.97 16.8 14.2C16.63 14.43 16.1 14.99 15.93 15.16C15.76 15.34 15.59 15.37 15.34 15.24C15.09 15.11 14.18 14.8 13.09 13.84C12.24 13.09 11.66 12.2 11.53 12.03C11.4 11.86 11.55 11.72 11.68 11.59C11.8 11.47 11.95 11.27 12.08 11.13C12.22 10.99 12.28 10.89 12.38 10.72C12.48 10.55 12.41 10.38 12.35 10.24C12.28 10.11 11.7 8.68 11.48 8.15C11.26 7.62 11.04 7.23 10.87 7.23H9.15Z" />
      </svg>
    ),
    label: 'WhatsApp',
  },
  {
    href: 'https://www.instagram.com/gdg_reva?igsh=eGwyNGcwaG43amdt',
    icon: <Instagram />,
    label: 'Instagram',
  },
  {
    href: 'https://www.linkedin.com/company/gdg-on-campus-reva-university-bengaluru-india/?viewAsMember=true',
    icon: <Linkedin />,
    label: 'LinkedIn',
  },
];

export function Footer() {
  return (
    <footer className="bg-card/30 border-t border-border/30 backdrop-blur-lg w-full mt-auto py-6 px-4 md:px-6 pb-24">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Made with ❤️ by GDG on Campus REVA University
        </p>
        <div className="flex flex-row items-center gap-2">
          {socialLinks.map((link) => (
            <Button
              key={link.href}
              asChild
              variant="ghost"
              size="icon"
              aria-label={link.label}
            >
              <Link href={link.href} target="_blank" rel="noopener noreferrer">
                {link.icon}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
