'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary of tasks.
 *
 * - generateTaskSummary - A function that takes a list of tasks and returns a concise summary.
 * - GenerateTaskSummaryInput - The input type for the generateTaskSummary function.
 * - GenerateTaskSummaryOutput - The return type for the generateTaskSummary function.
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
    platform: z.string().describe('The platform the task belongs to (e.g., Jira, Trello).'),
});

const GenerateTaskSummaryInputSchema = z.object({
  tasks: z.array(TaskSchema).describe('A list of all tasks to summarize.'),
});
export type GenerateTaskSummaryInput = z.infer<typeof GenerateTaskSummaryInputSchema>;


const GenerateTaskSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided tasks.'),
});
export type GenerateTaskSummaryOutput = z.infer<typeof GenerateTaskSummaryOutputSchema>;


export async function generateTaskSummary(
  input: GenerateTaskSummaryInput
): Promise<GenerateTaskSummaryOutput> {
  return generateTaskSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTaskSummaryPrompt',
  input: {schema: GenerateTaskSummaryInputSchema},
  output: {schema: GenerateTaskSummaryOutputSchema},
  prompt: `You are a project management assistant. Your task is to create a concise summary of the provided list of tasks.

  Analyze the tasks and generate a high-level overview. The summary should be a single paragraph that mentions:
  - The total number of tasks.
  - A breakdown of tasks by status (e.g., how many are in progress, to do, etc.).
  - Any notable high-priority tasks.
  - The variety of platforms being used (e.g., "Tasks are spread across Jira and Trello").

  Here is the list of tasks:
  {{#each tasks}}
  - {{title}} (Status: {{status}}, Priority: {{priority}}, Platform: {{platform}})
  {{/each}}

  Generate a summary based on this data.
  `,
});

const generateTaskSummaryFlow = ai.defineFlow(
  {
    name: 'generateTaskSummaryFlow',
    inputSchema: GenerateTaskSummaryInputSchema,
    outputSchema: GenerateTaskSummaryOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
