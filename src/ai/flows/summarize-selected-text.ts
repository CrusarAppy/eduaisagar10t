
'use server';

/**
 * @fileOverview A flow that summarizes selected text.
 *
 * - summarizeSelectedText - A function that handles the text summarization process.
 * - getSummarizeSelectedTextInputSchema - A function that returns the Zod schema for the input.
 * - getSummarizeSelectedTextOutputSchema - A function that returns the Zod schema for the output.
 * - SummarizeSelectedTextInput - The input type for the summarizeSelectedText function.
 * - SummarizeSelectedTextOutput - The return type for the summarizeSelectedText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export async function getSummarizeSelectedTextInputSchema() {
  return z.object({
    selectedText: z.string().describe('The text selected by the user to summarize.'),
  });
}
export const SummarizeSelectedTextInputSchema = await getSummarizeSelectedTextInputSchema();
export type SummarizeSelectedTextInput = z.infer<typeof SummarizeSelectedTextInputSchema>;

export async function getSummarizeSelectedTextOutputSchema() {
  return z.object({
    summary: z.string().describe('The summary of the selected text.'),
  });
}
export const SummarizeSelectedTextOutputSchema = await getSummarizeSelectedTextOutputSchema();
export type SummarizeSelectedTextOutput = z.infer<typeof SummarizeSelectedTextOutputSchema>;

export async function summarizeSelectedText(input: SummarizeSelectedTextInput): Promise<SummarizeSelectedTextOutput> {
  return summarizeSelectedTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSelectedTextPrompt',
  input: {schema: SummarizeSelectedTextInputSchema},
  output: {schema: SummarizeSelectedTextOutputSchema},
  prompt: `Summarize the following text:\n\n{{selectedText}}`,
});

const summarizeSelectedTextFlow = ai.defineFlow(
  {
    name: 'summarizeSelectedTextFlow',
    inputSchema: SummarizeSelectedTextInputSchema,
    outputSchema: SummarizeSelectedTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
