
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BookMarked, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface SyllabusItemProps {
  title: string;
  courseUrl: string;
  solutionUrl: string;
  moduleNumber: number;
}

export function SyllabusItem({
  title,
  courseUrl,
  solutionUrl,
  moduleNumber,
}: SyllabusItemProps) {
  return (
    <Card className="bg-card/60 backdrop-blur-xl flex flex-col transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20">
      <CardHeader className="flex-row gap-4 items-center">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary font-bold text-lg shrink-0">
          {moduleNumber}
        </div>
        <div className="flex-1">
          <CardTitle className="text-base font-semibold leading-tight">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button asChild variant="outline" size="sm">
          <Link href={courseUrl} target="_blank" rel="noopener noreferrer">
            <BookMarked className="mr-2 h-4 w-4" />
            Course Page
          </Link>
        </Button>
        <Button asChild variant="default" size="sm">
          <Link href={solutionUrl} target="_blank" rel="noopener noreferrer">
            <CheckCircle className="mr-2 h-4 w-4" />
            Solution
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
