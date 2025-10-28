
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  AlertTriangle,
  Lightbulb,
  Clock,
  Copy,
  CheckCircle,
  Laptop,
  Globe,
  Bookmark,
  LogIn,
  Coffee,
  Users,
  Gift,
} from 'lucide-react';

const rules = [
  {
    icon: Clock,
    title: 'Minimum 6 Minutes',
    text: 'Spend at least 6 minutes on each lab before ending it.',
    reason: 'Labs completed too quickly may be flagged as suspicious.',
  },
  {
    icon: Copy,
    title: 'One Lab at a Time',
    text: "Don't start two labs at once or simultaneously.",
    reason: 'Multiple concurrent labs can cause errors and confuse the system.',
  },
  {
    icon: CheckCircle,
    title: 'Complete 100% Score',
    text: "Don't end the lab before getting all 100 points.",
    reason: "Incomplete labs won't count toward your final completion score.",
  },
  {
    icon: Globe,
    title: 'Incognito Mode',
    text: 'Open all labs in an incognito window only.',
    reason: 'Setup: Lab page in a normal tab, Google Cloud Console in an incognito window.',
  },
  {
    icon: Laptop,
    title: 'Use Chrome Browser',
    text: 'Preferably use the Chrome browser only, not other browsers.',
    reason: 'Google Cloud Console works best with Chrome for optimal compatibility.',
  },
];

const proTips = [
    { icon: Bookmark, text: 'Bookmark working video solutions for quick reference.' },
    { icon: LogIn, text: 'Keep your Cloud Skills Boost account logged in to save time.' },
    { icon: Coffee, text: 'Take breaks between labs to stay fresh and avoid fatigue.' },
    { icon: Users, text: 'Join the WhatsApp group for help, updates, and community support.' },
];


export default function GuidePage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Study Jam Guide
        </h1>
        <p className="text-muted-foreground mt-2">
          Essential rules and tips for a successful study jam experience.
        </p>
      </div>
      
      <Card className="bg-primary/10 border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Gift className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline text-2xl text-primary">
              Redeem Your Credits!
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 text-foreground/90">
          <p>Please remember to redeem your Google Cloud credits as soon as possible. You can find your unique redemption link and instructions in the email you used to enroll in the program.</p>
          <p>If you have any questions or can't find the email, please don't hesitate to reach out on the WhatsApp group for assistance.</p>
        </CardContent>
      </Card>

      <Card className="bg-card/60 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-destructive" />
            <CardTitle className="font-headline text-2xl text-destructive">
              Important Rules to Follow
            </CardTitle>
          </div>
          <CardDescription>
            Keep these in mind to avoid any issues and ensure success! 🎓
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {rules.map((rule, index) => (
            <div key={index} className="flex items-start gap-4">
              <rule.icon className="h-8 w-8 text-primary mt-1 shrink-0" />
              <div>
                <h3 className="font-semibold">{rule.title}</h3>
                <p className="text-muted-foreground">{rule.text}</p>
                <p className="text-xs text-muted-foreground/80 mt-1">
                  <span className="font-bold">Why?</span> {rule.reason}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-card/60 backdrop-blur-xl">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Lightbulb className="h-6 w-6 text-accent" />
            <CardTitle className="font-headline text-2xl text-accent">
              Pro Tips for Success
            </CardTitle>
          </div>
          <CardDescription>
            A few extra tips to help you get the most out of the study jam.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {proTips.map((tip, index) => (
                <div key={index} className="flex items-center gap-4">
                    <tip.icon className="h-5 w-5 text-primary shrink-0" />
                    <p className="text-muted-foreground">{tip.text}</p>
                </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
