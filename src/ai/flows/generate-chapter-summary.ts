
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating chapter summaries.
 *
 * - generateChapterSummary - A function that generates a chapter summary based on user input.
 * - getGenerateChapterSummaryInputSchema - A function that returns the Zod schema for the input.
 * - getGenerateChapterSummaryOutputSchema - A function that returns the Zod schema for the output.
 * - GenerateChapterSummaryInput - The input type for the generateChapterSummary function.
 * - GenerateChapterSummaryOutput - The return type for the generateChapterSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export async function getGenerateChapterSummaryInputSchema() {
  return z.object({
    chapterText: z
      .string()
      .describe('The text content of the chapter to be summarized.'),
  });
}
export const GenerateChapterSummaryInputSchema = await getGenerateChapterSummaryInputSchema();

export type GenerateChapterSummaryInput = z.infer<
  typeof GenerateChapterSummaryInputSchema
>;

export async function getGenerateChapterSummaryOutputSchema() {
  return z.object({
    summaryShort: z.string().describe('A concise summary of the chapter.'),
    summaryDetailed: z.string().describe('A detailed summary of the chapter.'),
    keywords: z.array(z.string()).describe('A list of important keywords.'),
    examExplanation: z
      .string()
      .describe(
        'An explanation of the topic focused on exam preparation.'
      ),
  });
}
export const GenerateChapterSummaryOutputSchema = await getGenerateChapterSummaryOutputSchema();

export type GenerateChapterSummaryOutput = z.infer<
  typeof GenerateChapterSummaryOutputSchema
>;

export async function generateChapterSummary(
  input: GenerateChapterSummaryInput
): Promise<GenerateChapterSummaryOutput> {
  return generateChapterSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChapterSummaryPrompt',
  input: { schema: GenerateChapterSummaryInputSchema },
  output: { schema: GenerateChapterSummaryOutputSchema },
  prompt: `You are an expert academic assistant. Analyze the following text and provide:
1.  A short, concise summary.
2.  A more detailed summary.
3.  A list of important keywords.
4.  An explanation of the topic with a focus on what would be important for an exam.

Text to analyze:
{{{chapterText}}}`,
});

const generateChapterSummaryFlow = ai.defineFlow(
  {
    name: 'generateChapterSummaryFlow',
    inputSchema: GenerateChapterSummaryInputSchema,
    outputSchema: GenerateChapterSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
