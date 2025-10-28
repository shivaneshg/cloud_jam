
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Gift,
  Star,
  Trophy,
  Users,
  Check,
  Badge,
  Calendar,
} from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const tiers = [
  {
    tier: 1,
    title: 'Tier 1 Prize pack',
    target: 'if 100 students complete all 19+1 badges',
    rewards: [
      'Google Cloud Bag',
      'Google Cloud T-Shirt',
      'Google Cloud Bottle',
      'Stickers & Goodies',
      'Certificate of Participation',
      'Digital Badges',
      'Easy Access to All GDG OC Events',
    ],
    imageId: 'reward-tier-1',
  },
  {
    tier: 2,
    title: 'Tier 2 Prize pack',
    target: 'if 70 students complete all 19+1 badges',
    rewards: [
      'Google Cloud T-Shirt',
      'Google Cloud Bottle',
      'Stickers & Goodies',
      'Certificate of Participation',
      'Digital Badges',
      'Easy Access to All GDG OC Events',
    ],
    imageId: 'reward-tier-2',
  },
  {
    tier: 3,
    title: 'Tier 3 Prize pack',
    target: 'If 50 students complete all 19+1 badges',
    rewards: [
      'Google Cloud T-Shirt',
      'Stickers & Goodies',
      'Certificate of Participation',
      'Digital Badges',
      'Easy Access to All GDG OC Events',
    ],
    imageId: 'reward-tier-3',
  },
];

const getImage = (id: string) => {
  return PlaceHolderImages.find((img) => img.id === id);
};

export default function RewardsPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          What You Can Win! 🏆
        </h1>
        <p className="text-muted-foreground mt-2">
          Complete the Google Cloud Study Jam and earn exclusive Google Cloud
          swags based on your tier!
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
        {tiers.map((tier) => {
          const image = getImage(tier.imageId);
          return (
            <Card
              key={tier.tier}
              className="bg-card/60 backdrop-blur-xl flex flex-col transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              <CardHeader>
                <div className="flex justify-between items-center">
                  <Badge
                    variant="default"
                    className="text-sm bg-primary/10 text-primary border-primary/20"
                  >
                    Tier {tier.tier}
                  </Badge>
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-headline text-2xl pt-2">
                  {tier.title}
                </CardTitle>
                <CardDescription>
                  <span className="font-semibold">Target:</span> {tier.target}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                {image && (
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <div>
                  <h4 className="font-semibold mb-2">Rewards Include:</h4>
                  <ul className="space-y-2">
                    {tier.rewards.map((reward, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                        <span className="text-muted-foreground">{reward}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
