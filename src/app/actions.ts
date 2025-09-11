
'use server';

import { prioritizeTasks, PrioritizeTasksInput, PrioritizeTasksOutput } from '@/ai/flows/ai-task-prioritization';
import { getSmartAutomationSuggestions, SmartAutomationSuggestionsInput, SmartAutomationSuggestionsOutput } from '@/ai/flows/smart-automation-suggestions';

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
