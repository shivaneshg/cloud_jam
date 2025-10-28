
import { Participant } from '@/lib/definitions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface TopFiveCardProps {
  participants: Participant[];
  className?: string;
}

export function TopFiveCard({
  participants,
  className,
}: TopFiveCardProps) {
  return (
    <Card className={cn('bg-card/60 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20', className)}>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          <div className="flex-1">
            <CardTitle className="font-headline text-lg">
              Top 5 Performers
            </CardTitle>
            <CardDescription>Current leaders in the ranking</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {participants.length > 0 ? (
          <div className="space-y-3">
            {participants.map((p) => (
              <Link
                key={p.id}
                href={`/profile/${p.id}`}
                className="flex items-center hover:bg-muted/50 p-2 rounded-md transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-muted-foreground w-6 text-center">
                    #{p.rank}
                  </span>
                  <span className="font-medium text-sm">{p.name}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm text-center py-4">
            No participant data available.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
