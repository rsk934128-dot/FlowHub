'use server';

/**
 * @fileOverview AI-driven suggestions for automating repetitive tasks across integrated platforms.
 *
 * - getSmartAutomationSuggestions - A function that provides AI-driven suggestions for automating repetitive tasks.
 * - SmartAutomationSuggestionsInput - The input type for the getSmartAutomationSuggestions function.
 * - SmartAutomationSuggestionsOutput - The return type for the getSmartAutomationSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartAutomationSuggestionsInputSchema = z.object({
  userDescription: z
    .string()
    .describe('Description of the user, their role, and typical tasks.'),
  integratedPlatforms: z
    .string()
    .describe(
      'A comma-separated list of integrated platforms the user utilizes (e.g., Jira, Trello, Slack, Google Workspace).'
    ),
  recentTasks: z
    .string()
    .describe(
      'A brief description of the users recent tasks, including the tools used and the approximate time spent on each task.'
    ),
});
export type SmartAutomationSuggestionsInput = z.infer<
  typeof SmartAutomationSuggestionsInputSchema
>;

const SmartAutomationSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe(
      'A list of AI-driven suggestions for automating repetitive tasks, including the specific platforms and tools involved.'
    ),
  reasoning: z
    .string()
    .describe('The AI’s reasoning for each automation suggestion.'),
});
export type SmartAutomationSuggestionsOutput = z.infer<
  typeof SmartAutomationSuggestionsOutputSchema
>;

export async function getSmartAutomationSuggestions(
  input: SmartAutomationSuggestionsInput
): Promise<SmartAutomationSuggestionsOutput> {
  return smartAutomationSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartAutomationSuggestionsPrompt',
  input: {schema: SmartAutomationSuggestionsInputSchema},
  output: {schema: SmartAutomationSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to provide smart automation suggestions for users based on their role, tasks, and integrated platforms.

  Analyze the following information to suggest automations that can reduce manual effort and increase efficiency.

  User Description: {{{userDescription}}}
  Integrated Platforms: {{{integratedPlatforms}}}
  Recent Tasks: {{{recentTasks}}}

  Provide a list of automation suggestions and the reasoning behind each suggestion. Be specific about which platforms and tools are involved in each automation.

  Example:
  {
    "suggestions": [
      "Automate meeting scheduling using Google Calendar and Slack integration to automatically propose meeting times based on team availability.",
      "Generate weekly progress reports automatically from Jira data and send them via email using Google Workspace."
    ],
    "reasoning": "These automations will save time by eliminating manual scheduling and reporting tasks."
  }

  Return the output in a JSON format.
  `,
});

const smartAutomationSuggestionsFlow = ai.defineFlow(
  {
    name: 'smartAutomationSuggestionsFlow',
    inputSchema: SmartAutomationSuggestionsInputSchema,
    outputSchema: SmartAutomationSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
