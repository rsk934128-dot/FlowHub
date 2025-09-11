
'use server';
/**
 * @fileOverview This file defines a Genkit flow for AI-powered task prioritization.
 *
 * - prioritizeTasks - A function that takes task details and team workload as input and returns a prioritized list of tasks with potential delay flags.
 * - PrioritizeTasksInput - The input type for the prioritizeTasks function.
 * - PrioritizeTasksOutput - The return type for the prioritizeTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaskSchema = z.object({
  id: z.string().describe('Unique identifier for the task.'),
  name: z.string().describe('Name of the task.'),
  deadline: z.string().describe('Task deadline in ISO format (YYYY-MM-DD).'),
  importance: z
    .enum(['High', 'Medium', 'Low'])
    .describe('Importance level of the task.'),
  assignee: z.string().describe('The person the task is assigned to'),
});

const PrioritizeTasksInputSchema = z.object({
  tasks: z.array(TaskSchema).describe('List of tasks to prioritize.'),
  teamWorkload: z
    .record(z.string(), z.number())
    .describe(
      'Current workload of each team member (e.g., {"Alex Johnson": 5, "Maria Garcia": 3})'
    ),
});
export type PrioritizeTasksInput = z.infer<typeof PrioritizeTasksInputSchema>;

const PrioritizedTaskSchema = TaskSchema.extend({
  delay_risk: z
    .boolean()
    .describe('Whether the task is at risk of being delayed.'),
});

const PrioritizeTasksOutputSchema = z.object({
  prioritized_tasks: z
    .array(PrioritizedTaskSchema)
    .describe(
      'The prioritized list of tasks, including a flag for potential delays.'
    ),
});
export type PrioritizeTasksOutput = z.infer<typeof PrioritizeTasksOutputSchema>;

export async function prioritizeTasks(
  input: PrioritizeTasksInput
): Promise<PrioritizeTasksOutput> {
  return prioritizeTasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'prioritizeTasksPrompt',
  input: {schema: PrioritizeTasksInputSchema},
  output: {schema: PrioritizeTasksOutputSchema},
  prompt: `You are an expert project manager. Your role is to prioritize tasks based on their deadline, importance, and the current workload of the team members assigned to them.

Analyze the provided task list and team workload to determine the optimal order for completing the tasks.

Tasks:
{{#each tasks}}
- {{name}} (ID: {{id}}): Deadline on {{deadline}}, {{importance}} importance, assigned to {{assignee}}.
{{/each}}

Team Workload (number of tasks per person):
{{#each teamWorkload}}
- {{@key}}: {{this}}
{{/each}}

Based on this information, create a prioritized list of tasks. For each task, also assess if there is a risk of delay. A delay is likely if a team member is overloaded (e.g., assigned more than 5 tasks) and the task has a tight deadline (e.g., due in the next 3 days).

Return a JSON object with a single key "prioritized_tasks" which is an array of task objects. Each task object should include the original task details plus a "delay_risk" boolean field.
`,
});

const prioritizeTasksFlow = ai.defineFlow(
  {
    name: 'prioritizeTasksFlow',
    inputSchema: PrioritizeTasksInputSchema,
    outputSchema: PrioritizeTasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
