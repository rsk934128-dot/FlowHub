
'use server';

import { prioritizeTasks, PrioritizeTasksInput, PrioritizeTasksOutput } from '@/ai/flows/ai-task-prioritization';
import { getSmartAutomationSuggestions, SmartAutomationSuggestionsInput, SmartAutomationSuggestionsOutput } from '@/ai/flows/smart-automation-suggestions';
import { getTaskReminders, type TaskReminderOutput } from '@/ai/flows/task-reminder-flow';
import { generateTaskSummary, GenerateTaskSummaryInput, GenerateTaskSummaryOutput } from '@/ai/flows/generate-task-summary';
import { tasks } from '@/lib/mock-data';
import type { Task } from '@/lib/mock-data';


export async function getPrioritizedTasks(input: PrioritizeTasksInput): Promise<PrioritizeTasksOutput | { error: string }> {
  try {
    const result = await prioritizeTasks(input);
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

type TaskForReminder = Pick<Task, 'id' | 'title' | 'assignee' | 'deadline' | 'status' | 'priority'>;

export async function sendTaskReminders(): Promise<TaskReminderOutput | { error: string }> {
  try {
    const result = await getTaskReminders({
      tasks: tasks.map(t => ({
        id: t.id,
        title: t.title,
        assigneeName: t.assignee.name,
        deadline: t.deadline,
        status: t.status,
        priority: t.priority
      }))
    });
    return result;
  } catch (error) {
    console.error('Error sending task reminders:', error);
    return { error: 'Failed to get task reminders. Please try again.' };
  }
}


export async function getTaskSummary(): Promise<GenerateTaskSummaryOutput | { error: string }> {
    try {
        const result = await generateTaskSummary({
            tasks: tasks.map(t => ({
                id: t.id,
                title: t.title,
                assigneeName: t.assignee.name,
                deadline: t.deadline,
                status: t.status,
                priority: t.priority,
                platform: t.platform
            }))
        });
        return result;
    } catch (error) {
        console.error('Error generating task summary:', error);
        return { error: 'Failed to generate task summary. Please try again.' };
    }
}
