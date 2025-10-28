'use client';

import { generatePersonalizedMessage } from '@/ai/flows/personalized-profile-message';
import { Participant } from '@/lib/definitions';
import { useEffect, useState, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';

export function PersonalizedMessage({
  participant,
}: {
  participant: Participant;
}) {
  const [message, setMessage] = useState('');
  const [isPending, startTransition] = useTransition();

  const getMessage = () => {
    startTransition(async () => {
      const result = await generatePersonalizedMessage({
        userName: participant.name.split(' ')[0],
        badgesCompleted: participant.badgesCompleted,
        arcadeScore: participant.arcadeScore,
        creditsRedeemed: participant.creditsRedeemed,
      });
      setMessage(result.message);
    });
  }

  useEffect(() => {
    getMessage();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [participant.id]);

  return (
    <Card className="bg-primary/10 border-primary/20">
      <CardHeader className="flex-row items-start justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline text-xl text-primary">
            Your Progress Summary
          </CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={getMessage} disabled={isPending}>
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span className="sr-only">Generate new message</span>
        </Button>
      </CardHeader>
      <CardContent>
        {isPending && !message ? (
          <div className="flex items-center gap-2 text-muted-foreground">
             <Loader2 className="h-4 w-4 animate-spin" />
             <span>Generating personalized message...</span>
          </div>
        ) : (
          <p className="text-lg text-foreground/90">{message}</p>
        )}
      </CardContent>
    </Card>
  );
}
