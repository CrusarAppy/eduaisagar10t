'use server';
/**
 * @fileOverview A Genkit flow for generating study notes.
 *
 * - generateNotes - A function that generates notes for a given subject and chapter.
 * - getGenerateNotesInputSchema - A function that returns the Zod schema for the input.
 * - getGenerateNotesOutputSchema - A function that returns the Zod schema for the output.
 * - GenerateNotesInput - The input type for the generateNotes function.
 * - GenerateNotesOutput - The return type for the generateNotes function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export async function getGenerateNotesInputSchema() {
  return z.object({
    subject: z.string().describe('The subject of the notes.'),
    chapter: z.string().describe('The chapter for which to generate notes.'),
  });
}
export const GenerateNotesInputSchema = await getGenerateNotesInputSchema();
export type GenerateNotesInput = z.infer<typeof GenerateNotesInputSchema>;

export async function getGenerateNotesOutputSchema() {
  return z.object({
    shortNotes: z.string().describe('Concise notes for quick revision, formatted as Markdown.'),
    longNotes: z.string().describe('Detailed, comprehensive notes, formatted as Markdown.'),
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
}
export const GenerateNotesOutputSchema = await getGenerateNotesOutputSchema();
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
  prompt: `You are an expert educator creating study materials for a Class 9/10 student.
Generate a complete set of study notes for the subject "{{subject}}", focusing on the chapter "{{chapter}}".

Please provide the following sections, ensuring the output is clear, well-structured, and easy to understand:

1.  **Short Notes:** Create a brief, point-form overview of the chapter's main topics. This should be perfect for quick revision. Use Markdown for lists.
2.  **Long Notes:** Write a detailed and comprehensive explanation of all topics in the chapter. Use headings, subheadings, bold text, and lists with Markdown to structure the content logically.
3.  **Definition List:** Identify and list important terms from the chapter with their clear and simple definitions.
4.  **Formula List:** If the subject is Math or Science, list all relevant formulas. For each formula, provide a brief explanation of what it represents and the variables involved. If not applicable, return an empty array.
5.  **Examples:** Provide a few worked-out examples that illustrate key concepts or problem-solving techniques. Explain each step of the example.
6.  **Important for SEE Exam:** List key points, potential questions, and topics that are highly relevant for the Secondary Education Examination (SEE).

Format all text-based outputs (shortNotes, longNotes) using Markdown for readability.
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
