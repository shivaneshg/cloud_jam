import { getParticipants } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LeaderboardTable } from '@/components/leaderboard/leaderboard-table';
import { columns } from '@/components/leaderboard/columns';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function LeaderboardPage() {
  return (
    <Card className="bg-card/60 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Leaderboard</CardTitle>
        <CardDescription>
          Participant rankings and progress. Click on a participant to view their profile.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
          <LeaderboardData />
        </Suspense>
      </CardContent>
    </Card>
  );
}

async function LeaderboardData() {
  const participants = await getParticipants();
  return <LeaderboardTable columns={columns} data={participants} />;
}
