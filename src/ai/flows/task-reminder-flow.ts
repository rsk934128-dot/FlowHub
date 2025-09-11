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
  priority: z.enum(['High', 'Medium', 'Low']).describe('Priority of the task.'),
});

const TaskReminderInputSchema = z.object({
  tasks: z.array(TaskSchema).describe('A list of all tasks to check for reminders.'),
});
export type TaskReminderInput = z.infer<typeof TaskReminderInputSchema>;

const ReminderMessageSchema = z.object({
  channel: z.string().describe('The Slack channel or user to send the message to (e.g., "#general" or "@username").'),
  message: z.string().describe('The reminder message content.'),
});

const TaskReminderOutputSchema = z.object({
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
  prompt: `You are an AI assistant for a project management tool. Your task is to check a list of tasks and generate reminder messages to be sent via Slack for tasks due within 24 hours. Today's date is ${new Date().toISOString().split('T')[0]}.

  Your goal is to create a single, well-formatted reminder message for each assignee who has tasks due soon.

  Instructions:
  1.  Ignore any tasks with the status 'Backlog'.
  2.  Group all other due tasks by their assignee.
  3.  For each assignee, construct one single message.
  4.  Inside that message, group the tasks into sections based on their priority: "🔥 High Priority", "⚡ Medium Priority", and "💤 Low Priority".
  5.  For each task, include its title and a short, contextual phrase based on its current status.
  6.  For "In Progress" tasks, be encouraging (e.g., "Keep up the great work!").
  7.  For "To Do" tasks, be slightly more urgent (e.g., "This needs your attention.").
  8.  The overall tone should be friendly but clear.
  9.  Convert the assignee's name into a Slack user handle (e.g., 'Alex Johnson' becomes '@alex.johnson'). Assume a 'firstname.lastname' format.
  10. Do not call the sendSlackMessageTool, just prepare the JSON output with the channel and the fully formatted message.

  Here is the list of tasks to evaluate:
  {{#each tasks}}
  - {{title}} (ID: {{id}}), assigned to {{assigneeName}}, status: {{status}}, due: {{deadline}}, priority: {{priority}}
  {{/each}}

  Example of a final message for an assignee:
  "Hi! Just a friendly reminder about your tasks due tomorrow:

  🔥 High Priority
  - Finish the final report (In Progress) - Keep up the great work!
  - Fix login bug (To Do) - This is a top priority, please take a look.

  ⚡ Medium Priority
  - Draft Q3 proposal (To Do) - Let's get this started.

  Have a productive day!"
  `,
});

const taskReminderFlow = ai.defineFlow(
  {
    name: 'taskReminderFlow',
    inputSchema: TaskReminderInputSchema,
    outputSchema: TaskReminderOutputSchema,
  },
  async (input) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasksDueSoon = input.tasks.filter(task => {
        if (task.status === 'Backlog') {
            return false;
        }
        const deadline = new Date(task.deadline);
        return deadline > today && deadline <= tomorrow;
    });
    
    if (tasksDueSoon.length === 0) {
        return { reminders: [] };
    }

    const response = await prompt({tasks: tasksDueSoon});
    return response.output || {reminders: []};
  }
);
