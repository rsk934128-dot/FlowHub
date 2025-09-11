'use client';

import { useState } from 'react';
import { FileText, Loader, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getTaskSummary } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export function TaskSummary() {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary(null);

    const result = await getTaskSummary();

    setIsLoading(false);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Summary Generation Failed',
        description: result.error,
      });
    } else {
      setSummary(result.summary);
      toast({
        title: 'Summary Ready!',
        description: 'AI has generated a summary of your tasks.',
      });
    }
  };

  return (
    <div className="space-y-4">
      <Alert>
        <FileText className="h-4 w-4" />
        <AlertTitle>AI-Powered Task Summary</AlertTitle>
        <AlertDescription>
          Generate a quick summary of all your tasks to get a high-level overview of your workload.
        </AlertDescription>
      </Alert>
      <Button onClick={handleGenerateSummary} disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
        {isLoading ? (
          <Loader className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="mr-2 h-4 w-4" />
        )}
        Generate Summary
      </Button>

      {summary && (
        <div>
          <h4 className="font-semibold mb-2">Task Overview:</h4>
          <Alert>
            <AlertDescription>{summary}</AlertDescription>
          </Alert>
        </div>
      )}
    </div>
  );
}
