import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface SummaryCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  description?: string;
  className?: string;
}

export function SummaryCard({
  icon: Icon,
  title,
  value,
  description,
  className,
}: SummaryCardProps) {
  return (
    <Card className={cn('bg-card/60 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20', className)}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
