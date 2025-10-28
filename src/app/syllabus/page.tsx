
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SyllabusItem } from '@/components/syllabus/syllabus-item';
import { syllabusData } from '@/lib/syllabus-data';
import { BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SyllabusPage() {
  return (
    <div className="space-y-6">
      <Link href="https://docs.google.com/spreadsheets/u/0/d/e/2PACX-1vRB406SGkUY4Q5jRqYBSZqRGfsK6MsESzdtbHaoXnYT3isC2CcBFrloYq3gcO61Gbw58qSw9RB4FXoM/pubhtml?gid=0&single=true&pli=1" target="_blank" rel="noopener noreferrer" className="block">
        <Card className="bg-card/60 backdrop-blur-xl transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20">
          <CardHeader>
            <div className="flex items-center gap-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                  Study Jam Syllabus
                  <ArrowRight className="h-6 w-6 text-muted-foreground" />
                </CardTitle>
                <CardDescription>
                  Your learning path for the Google Cloud Study Jam. Complete all modules to master the curriculum.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>
      </Link>
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {syllabusData.map((item, index) => (
          <SyllabusItem
            key={index}
            title={item.title}
            courseUrl={item.courseUrl}
            solutionUrl={item.solutionUrl}
            moduleNumber={index + 1}
          />
        ))}
      </div>
    </div>
  );
}
