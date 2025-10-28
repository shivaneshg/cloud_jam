
import { getParticipantById } from '@/lib/data';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge as BadgeIcon, Gamepad2, Award, CheckCircle, XCircle, Trophy } from 'lucide-react';
import { PersonalizedMessage } from '@/components/profile/personalized-message';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';

export default async function ProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const participant = await getParticipantById(params.id);

  if (!participant) {
    notFound();
  }
  
  return (
    <div className="space-y-6">
      <Card className="bg-card/60 backdrop-blur-xl overflow-hidden">
        <CardHeader className="flex flex-col md:flex-row items-center gap-6 p-6">
          <div className="text-center md:text-left">
            <h1 className="font-headline text-4xl font-bold">{participant.name}</h1>
            <p className="text-lg text-muted-foreground">{participant.email}</p>
            <div className="mt-2 flex items-center justify-center md:justify-start gap-4">
                <div className="text-xl font-bold">Rank: #{participant.rank}</div>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      <Suspense fallback={<Skeleton className="h-60" />}>
        <PersonalizedMessage participant={participant} />
      </Suspense>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-card/60 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Skill Badges</CardTitle>
            <BadgeIcon className="h-6 w-6 text-primary p-0 justify-center" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{participant.badgesCompleted}</div>
          </CardContent>
        </Card>
        <Card className="bg-card/60 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Arcade Score</CardTitle>
            <Gamepad2 className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{participant.arcadeScore.toLocaleString()}</div>
          </CardContent>
        </Card>
         <Card className="bg-card/60 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20">
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Credits Redeemed</CardTitle>
            <Award className="h-6 w-6 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-center gap-2">
                {participant.creditsRedeemed ? (
                    <>
                        <CheckCircle className="h-6 w-6 text-accent" />
                        <span>Yes</span>
                    </>
                ) : (
                    <>
                        <XCircle className="h-6 w-6 text-muted-foreground" />
                        <span>No</span>
                    </>
                )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card/60 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              Completed Skill Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            {participant.completedBadgeNames && participant.completedBadgeNames.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {participant.completedBadgeNames.map((badgeName, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {badgeName}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No skill badges completed yet.</p>
            )}
          </CardContent>
        </Card>
        
        <Card className="bg-card/60 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gamepad2 className="h-5 w-5 text-primary" />
              Completed Arcade Games
            </CardTitle>
          </CardHeader>
          <CardContent>
            {participant.completedGameNames && participant.completedGameNames.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {participant.completedGameNames.map((gameName, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {gameName}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No arcade games completed yet.</p>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
