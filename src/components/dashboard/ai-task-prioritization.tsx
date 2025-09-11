'use client';

import { useState } from 'react';
import { Wand2, AlertTriangle, CheckCircle, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { tasks as allTasks, teamWorkload } from '@/lib/mock-data';
import { getPrioritizedTasks } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { ScrollArea } from '../ui/scroll-area';

type PrioritizedTask = (typeof allTasks)[0] & { delay_risk?: boolean };

export function AiTaskPrioritization() {
  const [prioritizedTasks, setPrioritizedTasks] = useState<PrioritizedTask[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handlePrioritize = async () => {
    setIsLoading(true);
    setPrioritizedTasks(null);

    const tasksToPrioritize = allTasks
        .filter(t => t.status === 'To Do' || t.status === 'In Progress')
        .map(t => ({
            id: t.id,
            title: t.title,
            deadline: t.deadline,
            priority: t.priority,
            assignee: t.assignee.name,
        }));

    const result = await getPrioritizedTasks({
      tasks: tasksToPrioritize,
      teamWorkload,
    });

    setIsLoading(false);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Prioritization Failed',
        description: result.error,
      });
    } else if (result.prioritized_tasks) {
      // The AI returns a list of task objects; we need to merge this with our full task data
      const enrichedTasks = result.prioritized_tasks.map(aiTask => {
          const originalTask = allTasks.find(t => t.id === aiTask.id);
          return { ...originalTask!, ...aiTask };
      });
      setPrioritizedTasks(enrichedTasks);
      toast({
          title: 'Tasks Prioritized!',
          description: 'AI analysis complete. See the new task order below.',
      });
    }
  };

  return (
    <div className="space-y-4">
      <Alert>
        <Wand2 className="h-4 w-4" />
        <AlertTitle>AI-Powered Prioritization</AlertTitle>
        <AlertDescription>
          Let AI analyze deadlines, priority, and workload to suggest the optimal task order for your team.
        </AlertDescription>
      </Alert>
      <Button onClick={handlePrioritize} disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
        {isLoading ? (
          <Loader className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="mr-2 h-4 w-4" />
        )}
        Prioritize with AI
      </Button>

      {prioritizedTasks && (
        <div>
          <h4 className="font-semibold mb-2">Suggested Task Order:</h4>
          <ScrollArea className="h-48 rounded-md border p-2">
            <ul className="space-y-2">
              {prioritizedTasks.map((task, index) => (
                <li key={task.id} className="flex items-center text-sm p-2 rounded-md bg-background">
                  <span className="text-muted-foreground mr-2 font-mono">#{index + 1}</span>
                  {task.delay_risk ? <AlertTriangle className="h-4 w-4 text-destructive mr-2" /> : <CheckCircle className="h-4 w-4 text-green-500 mr-2" />}
                  <span className="flex-1 truncate">{task.title}</span>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
