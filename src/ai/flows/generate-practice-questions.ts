
'use server';

/**
 * @fileOverview A flow to generate practice questions for a given topic.
 *
 * - generatePracticeQuestions - A function that generates practice questions for a given topic.
 * - getGeneratePracticeQuestionsInputSchema - A function that returns the Zod schema for the input.
 * - getGeneratePracticeQuestionsOutputSchema - A function that returns the Zod schema for the output.
 * - GeneratePracticeQuestionsInput - The input type for the generatePracticeQuestions function.
 * - GeneratePracticeQuestionsOutput - The return type for the generatePracticeQuestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export async function getGeneratePracticeQuestionsInputSchema() {
  return z.object({
    subject: z.string().describe('The subject of the questions.'),
    chapter: z.string().describe('The chapter for which to generate questions.'),
    difficulty: z
      .enum(['Easy', 'Medium', 'Hard'])
      .describe('The difficulty level of the questions.'),
  });
}
export const GeneratePracticeQuestionsInputSchema = await getGeneratePracticeQuestionsInputSchema();

export type GeneratePracticeQuestionsInput = z.infer<
  typeof GeneratePracticeQuestionsInputSchema
>;

const McqSchema = z.object({
  question: z.string(),
  options: z.array(z.string()),
  answer: z.string(),
});

const QuestionAnswerSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export async function getGeneratePracticeQuestionsOutputSchema() {
  return z.object({
    mcqs: z.array(McqSchema).describe('Multiple choice questions.'),
    shortQuestions: z
      .array(QuestionAnswerSchema)
      .describe('Short answer questions with solutions.'),
    longQuestions: z
      .array(QuestionAnswerSchema)
      .describe('Long answer questions with solutions.'),
    numericalProblems: z
      .array(QuestionAnswerSchema)
      .describe('Numerical problems with solutions (if applicable).'),
  });
}
export const GeneratePracticeQuestionsOutputSchema = await getGeneratePracticeQuestionsOutputSchema();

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
  input: { schema: GeneratePracticeQuestionsInputSchema },
  output: { schema: GeneratePracticeQuestionsOutputSchema },
  prompt: `You are a helpful assistant that generates practice questions for students for subject: {{subject}}.

  Generate a set of practice questions for the chapter: "{{chapter}}" with a difficulty level of "{{difficulty}}".

  Include the following types of questions:
  1. Multiple Choice Questions (MCQs)
  2. Short Questions
  3. Long Questions
  4. Numerical Problems (if the subject is Math or Science, otherwise return an empty array)

  Provide answers and solutions for all questions.
  `,
});

const generatePracticeQuestionsFlow = ai.defineFlow(
  {
    name: 'generatePracticeQuestionsFlow',
    inputSchema: GeneratePracticeQuestionsInputSchema,
    outputSchema: GeneratePracticeQuestionsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
