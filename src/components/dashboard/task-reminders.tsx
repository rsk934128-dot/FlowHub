
'use client';

import { useState } from 'react';
import { BellRing, Loader, Send, Slack } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sendTaskReminders } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { ScrollArea } from '../ui/scroll-area';

interface Reminder {
    channel: string;
    message: string;
}

export function TaskReminders() {
  const [reminders, setReminders] = useState<Reminder[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCheckReminders = async () => {
    setIsLoading(true);
    setReminders(null);

    const result = await sendTaskReminders();

    setIsLoading(false);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Reminder Check Failed',
        description: result.error,
      });
    } else {
      setReminders(result.reminders);
      toast({
          title: 'Reminder Check Complete!',
          description: result.reminders.length > 0
            ? `AI has prepared ${result.reminders.length} reminder(s) to be sent.`
            : 'No tasks are due within the next 24 hours.',
      });
    }
  };

  return (
    <div className="space-y-4">
      <Alert>
        <BellRing className="h-4 w-4" />
        <AlertTitle>Task Reminder Hub</AlertTitle>
        <AlertDescription>
          Check for tasks due within 24 hours and send reminders to the team via Slack.
        </AlertDescription>
      </Alert>
      <Button onClick={handleCheckReminders} disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
        {isLoading ? (
          <Loader className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Send className="mr-2 h-4 w-4" />
        )}
        Check for Due Tasks
      </Button>

      {reminders && (
        <div>
          <h4 className="font-semibold mb-2">Reminders to be Sent:</h4>
           {reminders.length > 0 ? (
            <ScrollArea className="h-40 rounded-md border p-2">
                <ul className="space-y-2">
                {reminders.map((reminder, index) => (
                    <li key={index} className="p-2 rounded-md bg-background text-sm">
                        <div className="flex items-center font-medium mb-1">
                            <Slack className="h-4 w-4 mr-2 text-muted-foreground" />
                            To: <span className="ml-1 font-mono text-primary">{reminder.channel}</span>
                        </div>
                        <p className="text-muted-foreground pl-6">{reminder.message}</p>
                    </li>
                ))}
                </ul>
          </ScrollArea>
           ) : (
            <Alert>
                <BellRing className="h-4 w-4" />
                <AlertTitle>All caught up!</AlertTitle>
                <AlertDescription>
                    No reminders are needed right now.
                </AlertDescription>
            </Alert>
           )}
        </div>
      )}
    </div>
  );
}
