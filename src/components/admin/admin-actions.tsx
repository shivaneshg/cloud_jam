'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { recalculateRanksAction, uploadCsv } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, RefreshCw, Loader2 } from 'lucide-react';
import { Separator } from '../ui/separator';

function SubmitButton({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon: React.ElementType;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Icon className="mr-2 h-4 w-4" />
      )}
      {children}
    </Button>
  );
}

export function AdminActions() {
  const [uploadState, uploadFormAction] = useActionState(uploadCsv, null);
  const [recalcState, recalcFormAction] = useActionState(
    recalculateRanksAction,
    null
  );
  const { toast } = useToast();

  useEffect(() => {
    if (uploadState?.message) {
      toast({
        title: 'CSV Upload',
        description: uploadState.message,
      });
    }
  }, [uploadState, toast]);

  useEffect(() => {
    if (recalcState?.message) {
      toast({
        title: 'Rank Recalculation',
        description: recalcState.message,
      });
    }
  }, [recalcState, toast]);

  return (
    <div className="space-y-8">
      <form action={uploadFormAction} className="space-y-4">
        <h3 className="font-headline text-lg font-semibold">
          Upload Participant Data
        </h3>
        <p className="text-sm text-muted-foreground">
          Upload a CSV file with participant data. The file should contain
          columns for: name, email, badgesCompleted, arcadeScore,
          creditsRedeemed.
        </p>
        <div className="grid w-full max-w-sm items-center gap-1.5">
          <Label htmlFor="csvFile">CSV File</Label>
          <Input id="csvFile" name="csvFile" type="file" accept=".csv" required />
        </div>
        <SubmitButton icon={UploadCloud}>Upload and Sync</SubmitButton>
      </form>

      <Separator />

      <form action={recalcFormAction} className="space-y-4">
        <h3 className="font-headline text-lg font-semibold">
          Recalculate Ranks
        </h3>
        <p className="text-sm text-muted-foreground">
          Manually trigger a recalculation of ranks based on the current data.
          This will update rank movement indicators.
        </p>
        <SubmitButton icon={RefreshCw}>Recalculate Ranks</SubmitButton>
      </form>
    </div>
  );
}
