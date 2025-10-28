
import { getSummary } from '@/lib/data';
import {
  Award,
  Badge,
  Gamepad2,
  Users,
  UserCheck,
  TrendingUp,
  Target,
  Trophy,
  CheckCircle,
  Clock,
  Zap,
  BookOpen,
  Users2,
} from 'lucide-react';
import { SummaryCard } from '@/components/dashboard/summary-card';
import { TopPerformerCard } from '@/components/dashboard/top-performer-card';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { TopFiveCard } from '@/components/dashboard/top-five-card';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Suspense
        fallback={
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(12)].map((_, i) => (
              <Skeleton key={i} className="h-36" />
            ))}
          </div>
        }
      >
        <SummaryAndPerformerData />
      </Suspense>
    </div>
  );
}

async function SummaryAndPerformerData() {
  const summary = await getSummary();
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <SummaryCard
        icon={Users2}
        title="Total Participants"
        description="Users Enrolled"
        value={summary.totalParticipants}
      />
      <SummaryCard
        icon={Zap}
        title="Active Participants"
        description="Started Their Journey"
        value={summary.activeParticipants}
      />
      <SummaryCard
        icon={Target}
        title="Completion Rate"
        description="Overall Progress"
        value="25%"
      />
       <SummaryCard
        icon={Trophy}
        title="All Badges & Games Done"
        description="Study Jam Finishers"
        value={summary.completedAllBadgesCount}
      />
      <SummaryCard
        icon={Badge}
        title="Total Badges Earned"
        description="Across All Participants"
        value={summary.totalBadges.toLocaleString()}
      />
       <SummaryCard
        icon={Gamepad2}
        title="Arcade Completed"
        description="Game Winners"
        value={summary.totalArcadeScore.toLocaleString()}
      />
      <SummaryCard
        icon={Award}
        title="Credits Redeemed"
        description="Cloud Skill Boost"
        value={summary.totalCreditsRedeemed}
      />
      <SummaryCard
        icon={Clock}
        title="Avg Time/Badge"
        description="Estimated Duration"
        value="2-4 hrs"
      />
      <TopPerformerCard
        performer={summary.topPerformer}
        className="lg:col-span-2 xl:col-span-2"
      />
      <TopFiveCard
        participants={summary.topFivePerformers}
        className="lg:col-span-2 xl:col-span-2"
      />
    </div>
  );
}
