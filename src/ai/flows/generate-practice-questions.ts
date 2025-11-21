'use server';

/**
 * @fileOverview A flow to generate practice questions for a given topic.
 *
 * - generatePracticeQuestions - A function that generates practice questions for a given topic.
 * - GeneratePracticeQuestionsInput - The input type for the generatePracticeQuestions function.
 * - GeneratePracticeQuestionsOutput - The return type for the generatePracticeQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePracticeQuestionsInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate practice questions.'),
  numQuestions: z
    .number()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of practice questions to generate.'),
});

export type GeneratePracticeQuestionsInput = z.infer<
  typeof GeneratePracticeQuestionsInputSchema
>;

const GeneratePracticeQuestionsOutputSchema = z.object({
  questions: z.array(z.string()).describe('The generated practice questions.'),
});

export type GeneratePracticeQuestionsOutput = z.infer<
  typeof GeneratePracticeQuestionsOutputSchema
>;

export async function generatePracticeQuestions(
  input: GeneratePracticeQuestionsInput
): Promise<GeneratePracticeQuestionsOutput> {
  return generatePracticeQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePracticeQuestionsPrompt',
  input: {schema: GeneratePracticeQuestionsInputSchema},
  output: {schema: GeneratePracticeQuestionsOutputSchema},
  prompt: `You are a helpful assistant that generates practice questions for students.

  Generate {{numQuestions}} practice questions about the topic: {{topic}}.\n  Return the questions as a list.

  Example:
  Topic: Photosynthesis
  Number of questions: 3
  Questions:
  1. What are the reactants and products of photosynthesis?
  2. Explain the role of chlorophyll in photosynthesis.
  3. Describe the two main stages of photosynthesis.
  `,
});

const generatePracticeQuestionsFlow = ai.defineFlow(
  {
    name: 'generatePracticeQuestionsFlow',
    inputSchema: GeneratePracticeQuestionsInputSchema,
    outputSchema: GeneratePracticeQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
