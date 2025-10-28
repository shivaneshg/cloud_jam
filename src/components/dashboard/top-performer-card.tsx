import { Participant } from '@/lib/definitions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Award } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface TopPerformerCardProps {
  performer: Participant | null;
  className?: string;
}

export function TopPerformerCard({
  performer,
  className,
}: TopPerformerCardProps) {
  if (!performer) {
    return (
      <Card
        className={cn(
          'bg-card/60 backdrop-blur-xl flex items-center justify-center h-full transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20',
          className
        )}
      >
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">No participant data available.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Link href={`/profile/${performer.id}`}>
      <Card
        className={cn(
          'bg-card/60 backdrop-blur-xl flex flex-col h-full text-center transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20',
          className
        )}
      >
        <CardHeader>
          <div className="flex flex-col items-center gap-2">
            <Award className="w-6 h-6 text-primary" />
            <CardTitle className="font-headline text-lg">
              Top Performer
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col flex-1 justify-center gap-4">
          <div className="text-xl font-bold text-foreground">
            {performer.name}
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-xs text-muted-foreground">Badges</p>
              <p className="text-lg font-bold">{performer.badgesCompleted}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Arcade</p>
              <p className="text-lg font-bold">{performer.arcadeScore}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-lg font-bold">
                {performer.totalScore.toLocaleString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
