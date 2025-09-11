
'use server';

import { prioritizeTasks, PrioritizeTasksInput } from '@/ai/flows/ai-task-prioritization';
import { getSmartAutomationSuggestions, SmartAutomationSuggestionsInput, SmartAutomationSuggestionsOutput } from '@/ai/flows/smart-automation-suggestions';
import { getTaskReminders, type TaskReminderOutput } from '@/ai/flows/task-reminder-flow';
import { tasks } from '@/lib/mock-data';
import type { Task } from '@/lib/mock-data';

// The full output schema is not defined in the provided file, so we'll define a placeholder here
// based on the description "prioritized list of tasks with potential delay flags".
// We assume it adds a `delay_risk` property.
type PrioritizedTask = PrioritizeTasksInput['tasks'][0] & { delay_risk?: boolean };
type AssumedPrioritizeTasksOutput = {
  prioritized_tasks: PrioritizedTask[];
};

export async function getPrioritizedTasks(input: PrioritizeTasksInput): Promise<AssumedPrioritizeTasksOutput | { error: string }> {
  try {
    // We cast the output because the full type isn't exported from the flow file.
    const result = await prioritizeTasks(input) as unknown as AssumedPrioritizeTasksOutput;
    return result;
  } catch (error) {
    console.error('Error prioritizing tasks:', error);
    return { error: 'Failed to get AI task prioritization. Please try again.' };
  }
}

export async function getAutomationSuggestions(input: SmartAutomationSuggestionsInput): Promise<SmartAutomationSuggestionsOutput | { error: string }> {
  try {
    const result = await getSmartAutomationSuggestions(input);
    return result;
  } catch (error) {
    console.error('Error getting automation suggestions:', error);
    return { error: 'Failed to get AI automation suggestions. Please try again.' };
  }
}

type TaskForReminder = Pick<Task, 'id' | 'title' | 'assignee' | 'deadline' | 'status'>;

export async function sendTaskReminders(): Promise<TaskReminderOutput | { error: string }> {
  try {
    const result = await getTaskReminders({
      tasks: tasks.map(t => ({
        id: t.id,
        title: t.title,
        assigneeName: t.assignee.name,
        deadline: t.deadline,
        status: t.status,
      }))
    });
    return result;
  } catch (error) {
    console.error('Error sending task reminders:', error);
    return { error: 'Failed to get task reminders. Please try again.' };
  }
}
