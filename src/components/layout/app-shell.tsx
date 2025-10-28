
'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  Home,
  Trophy,
  UserCircle,
  Shield,
  LogOut,
  LogIn,
  BookOpen,
  BookText,
  Gift,
} from 'lucide-react';
import { Button } from '../ui/button';
import { BottomNav } from './bottom-nav';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useAuth, useUser } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import Image from 'next/image';
import { Footer } from './footer';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/syllabus', label: 'Syllabus', icon: BookOpen },
  { href: '/guide', label: 'Guide', icon: BookText },
  { href: '/rewards', label: 'Rewards', icon: Gift },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useUser();
  const auth = useAuth();

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
      router.push('/');
    }
  };

  const getInitials = (name?: string | null) => {
    if (!name) return '';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return names[0][0];
  };

  return (
    <>
      <header className="sticky top-0 z-20 grid h-24 grid-cols-3 items-center border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-4">
          <Image
            src="/logo1.png"
            alt="Google Cloud Study Jam Logo"
            width={140}
            height={20}
            className="h-24 w-auto"
            priority
          />
        </div>
        <div className="flex items-center justify-center text-center">
          <div className="font-headline font-bold text-primary">
            <div className="flex flex-col items-center">
              <Link
                href="https://gdg.community.dev/gdg-on-campus-reva-university-bengaluru-india/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg md:text-xl lg:text-2xl hover:underline"
              >
                Google Cloud Study Jam
              </Link>
              <span className="text-xs sm:text-sm md:text-base text-foreground/80">
                GDG on Campus REVA University
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                {user ? (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL!} alt={user.displayName!} />
                    <AvatarFallback>
                      {getInitials(user.displayName)}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <UserCircle />
                )}
                <span className="sr-only">User Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {user ? (
                <>
                  <DropdownMenuItem asChild>
                    <Link href="/admin">
                      <Shield className="mr-2 h-4 w-4" />
                      <span>Admin Panel</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log Out</span>
                  </DropdownMenuItem>
                </>
              ) : (
                <DropdownMenuItem asChild>
                  <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    <span>Admin Login</span>
                  </Link>
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8 pb-24">{children}</main>
      <Footer />
      <BottomNav menuItems={menuItems} />
    </>
  );
}
