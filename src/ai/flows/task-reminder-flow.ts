'use server';

/**
 * @fileOverview This file defines a Genkit flow for sending AI-powered task reminders via Slack.
 *
 * - getTaskReminders - A function that takes a list of tasks and returns reminder messages for tasks due within 24 hours.
 * - TaskReminderInput - The input type for the getTaskReminders function.
 * - TaskReminderOutput - The return type for the getTaskReminders function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaskSchema = z.object({
  id: z.string().describe('Unique identifier for the task.'),
  title: z.string().describe('The title of the task.'),
  assigneeName: z.string().describe('Name of the person the task is assigned to.'),
  deadline: z.string().describe('Task deadline in ISO format (YYYY-MM-DD).'),
  status: z.string().describe('Current status of the task (e.g., "To Do", "In Progress").'),
});

export const TaskReminderInputSchema = z.object({
  tasks: z.array(TaskSchema).describe('A list of all tasks to check for reminders.'),
});
export type TaskReminderInput = z.infer<typeof TaskReminderInputSchema>;

const ReminderMessageSchema = z.object({
  channel: z.string().describe('The Slack channel or user to send the message to (e.g., "#general" or "@username").'),
  message: z.string().describe('The reminder message content.'),
});

export const TaskReminderOutputSchema = z.object({
  reminders: z.array(ReminderMessageSchema).describe('A list of reminder messages to be sent.'),
});
export type TaskReminderOutput = z.infer<typeof TaskReminderOutputSchema>;

// Mock tool for sending a Slack message.
// In a real application, this would use the Slack API.
const sendSlackMessageTool = ai.defineTool(
    {
      name: 'sendSlackMessage',
      description: 'Sends a message to a Slack channel or user.',
      inputSchema: z.object({
        channel: z.string().describe('The destination Slack channel or user ID.'),
        message: z.string().describe('The message to send.'),
      }),
      outputSchema: z.object({
        success: z.boolean(),
      }),
    },
    async ({ channel, message }) => {
      console.log(`Sending Slack message to ${channel}: "${message}"`);
      // This is a mock. In a real scenario, you'd use fetch() with the Slack API.
      return { success: true };
    }
  );


export async function getTaskReminders(
  input: TaskReminderInput
): Promise<TaskReminderOutput> {
  return taskReminderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'taskReminderPrompt',
  input: {schema: TaskReminderInputSchema},
  output: {schema: TaskReminderOutputSchema},
  tools: [sendSlackMessageTool],
  prompt: `You are an AI assistant for a project management tool. Your task is to check a list of tasks and determine if any reminders need to be sent via Slack.

  A reminder should be sent for any task that is due within the next 24 hours from today, {{currentDate}}.

  - For each task that meets the criteria, generate a friendly but clear reminder message for the assignee.
  - If a task is "In Progress", the tone should be encouraging.
  - If a task is still "To Do", the tone should be slightly more urgent.
  - The assignee's name should be converted to a Slack user handle (e.g., 'Alex Johnson' becomes '@alex.johnson'). Assume a 'firstname.lastname' format.

  Here is the list of tasks:
  {{#each tasks}}
  - {{title}} (ID: {{id}}), assigned to {{assigneeName}}, status: {{status}}, due: {{deadline}}
  {{/each}}

  Use the sendSlackMessageTool to send the reminders.
  `,
});

const taskReminderFlow = ai.defineFlow(
  {
    name: 'taskReminderFlow',
    inputSchema: TaskReminderInputSchema,
    outputSchema: TaskReminderOutputSchema,
  },
  async (input) => {
    // In a real scenario, you would have a cron job or scheduled task that calls this flow.
    // This flow would then check which tasks are due soon and send reminders.
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasksDueSoon = input.tasks.filter(task => {
        const deadline = new Date(task.deadline);
        return deadline > today && deadline <= tomorrow;
    });

    if (tasksDueSoon.length === 0) {
        return { reminders: [] };
    }
    
    // The AI will generate the reminder messages based on the prompt instructions.
    // For this simulation, we'll format them directly.
    const reminders = tasksDueSoon.map(task => {
        const assigneeHandle = '@' + task.assigneeName.toLowerCase().replace(' ', '.');
        let message;
        if (task.status === 'In Progress') {
            message = `⏰ Keep up the great work! Quick reminder that your task "${task.title}" is due tomorrow.`;
        } else {
            message = `🔴 Gentle nudge! Your task "${task.title}" is due tomorrow. Please prioritize it.`;
        }
        return {
            channel: assigneeHandle,
            message: message,
        };
    });

    return { reminders };
  }
);
