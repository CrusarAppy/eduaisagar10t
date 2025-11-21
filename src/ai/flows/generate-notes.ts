'use server';
/**
 * @fileOverview A Genkit flow for generating study notes.
 *
 * - generateNotes - A function that generates notes for a given subject and chapter.
 * - GenerateNotesInput - The input type for the generateNotes function.
 * - GenerateNotesOutput - The return type for the generateNotes function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GenerateNotesInputSchema = z.object({
  subject: z.string().describe('The subject of the notes.'),
  chapter: z.string().describe('The chapter for which to generate notes.'),
});

export type GenerateNotesInput = z.infer<typeof GenerateNotesInputSchema>;

export const GenerateNotesOutputSchema = z.object({
  shortNotes: z.string().describe('Concise notes for quick revision.'),
  longNotes: z.string().describe('Detailed, comprehensive notes.'),
  definitions: z
    .array(z.object({ term: z.string(), definition: z.string() }))
    .describe('A list of key terms and their definitions.'),
  formulas: z
    .array(z.object({ formula: z.string(), explanation: z.string() }))
    .describe('A list of important formulas and their explanations (if applicable).'),
  examples: z
    .array(z.object({ example: z.string(), explanation: z.string() }))
    .describe('Illustrative examples to clarify concepts.'),
  seePoints: z
    .array(z.string())
    .describe('Important points specifically for the SEE exam.'),
});

export type GenerateNotesOutput = z.infer<typeof GenerateNotesOutputSchema>;

export async function generateNotes(
  input: GenerateNotesInput
): Promise<GenerateNotesOutput> {
  return generateNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateNotesPrompt',
  input: { schema: GenerateNotesInputSchema },
  output: { schema: GenerateNotesOutputSchema },
  prompt: `You are an expert educator creating study materials for a student.
Generate a complete set of study notes for the subject "{{subject}}", focusing on the chapter "{{chapter}}".

Please provide the following sections:
1.  **Short Notes:** A brief overview for quick revision.
2.  **Long Notes:** Detailed and comprehensive explanation of all topics in the chapter.
3.  **Definition List:** A list of important terms and their definitions.
4.  **Formula List:** A list of all relevant formulas with brief explanations (if the subject is Math or Science, otherwise this can be empty).
5.  **Examples:** A few worked-out examples to illustrate key concepts.
6.  **Important for SEE Exam:** A list of key points and potential questions that are highly relevant for the Secondary Education Examination (SEE).

Format the output clearly with Markdown.
`,
});

const generateNotesFlow = ai.defineFlow(
  {
    name: 'generateNotesFlow',
    inputSchema: GenerateNotesInputSchema,
    outputSchema: GenerateNotesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
