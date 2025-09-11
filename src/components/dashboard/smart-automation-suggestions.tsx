'use client';

import { useState } from 'react';
import { Lightbulb, Check, Loader, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAutomationSuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface Suggestions {
    suggestions: string[];
    reasoning: string;
}

export function SmartAutomationSuggestions() {
  const [suggestions, setSuggestions] = useState<Suggestions | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [recentTasks, setRecentTasks] = useState('Weekly sprint planning in Jira, daily stand-ups in Slack, drafting reports in Google Docs. Spent about 4 hours on reporting last week.');

  const handleGetSuggestions = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuggestions(null);

    const result = await getAutomationSuggestions({
      userDescription: 'Product Manager for a SaaS company, responsible for coordinating between design, engineering, and marketing.',
      integratedPlatforms: 'Jira, Trello, Slack, Google Workspace',
      recentTasks,
    });
    
    setIsLoading(false);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'Suggestion Failed',
        description: result.error,
      });
    } else {
        setSuggestions(result);
        toast({
            title: 'Suggestions Ready!',
            description: 'AI has found some potential automations for you.',
        });
    }
  };

  return (
    <form onSubmit={handleGetSuggestions} className="space-y-4">
      <Alert>
        <Lightbulb className="h-4 w-4" />
        <AlertTitle>Smart Automation</AlertTitle>
        <AlertDescription>
          Describe your repetitive tasks and let AI find ways to automate them across your connected apps.
        </AlertDescription>
      </Alert>
      <div className="space-y-2">
        <Label htmlFor="recent-tasks">Describe your recent tasks</Label>
        <Textarea
          id="recent-tasks"
          value={recentTasks}
          onChange={(e) => setRecentTasks(e.target.value)}
          placeholder="e.g., Created 5 Jira tickets, reviewed 3 PRs, sent daily updates on Slack..."
          rows={3}
        />
      </div>
      <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
        {isLoading ? (
          <Loader className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Bot className="mr-2 h-4 w-4" />
        )}
        Get Suggestions
      </Button>

      {suggestions && (
        <div className="space-y-4 pt-4">
            <div>
                <h4 className="font-semibold mb-2">AI Suggestions:</h4>
                <ul className="space-y-2">
                {suggestions.suggestions.map((s, i) => (
                    <li key={i} className="flex items-start text-sm">
                    <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 shrink-0" />
                    <span>{s}</span>
                    </li>
                ))}
                </ul>
            </div>
             <Alert variant="default" className="bg-secondary/50">
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>Reasoning</AlertTitle>
                <AlertDescription>
                 {suggestions.reasoning}
                </AlertDescription>
            </Alert>
        </div>
      )}
    </form>
  );
}
