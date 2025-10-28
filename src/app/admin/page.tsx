'use client';

import { AdminActions } from '@/components/admin/admin-actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-card/60 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Admin Control Panel
          </CardTitle>
          <CardDescription>
            Manage participant data and leaderboard settings. Use these tools to
            synchronize data and update rankings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminActions />
        </CardContent>
      </Card>
    </div>
  );
}
