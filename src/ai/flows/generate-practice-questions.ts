
'use server';

/**
 * @fileOverview A flow to generate practice questions for a given topic.
 *
 * - generatePracticeQuestions - A function that generates practice questions for a given topic.
 * - GeneratePracticeQuestionsInput - The input type for the generatePracticeQuestions function.
 * - GeneratePracticeQuestionsOutput - The return type for the generatePracticeQuestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePracticeQuestionsInputSchema = z.object({
  subject: z.string().describe('The subject of the questions.'),
  chapter: z.string().describe('The chapter for which to generate questions.'),
  difficulty: z
    .enum(['Easy', 'Medium', 'Hard'])
    .describe('The difficulty level of the questions.'),
});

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

const GeneratePracticeQuestionsOutputSchema = z.object({
  mcqs: z.array(McqSchema).describe('An array of 5 multiple choice questions.'),
  shortQuestions: z
    .array(QuestionAnswerSchema)
    .describe('An array of 5 short answer questions with solutions.'),
  longQuestions: z
    .array(QuestionAnswerSchema)
    .describe('An array of 3 long answer questions with detailed solutions.'),
  numericalProblems: z
    .array(QuestionAnswerSchema)
    .describe('An array of 3 numerical problems with step-by-step solutions (if applicable to the subject).'),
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
  input: { schema: GeneratePracticeQuestionsInputSchema },
  output: { schema: GeneratePracticeQuestionsOutputSchema },
  prompt: `You are an expert question generator for students of class 9 and 10. Your task is to create a well-structured set of practice questions for a specific subject and chapter, based on the provided difficulty level.

Subject: {{subject}}
Chapter: "{{chapter}}"
Difficulty: "{{difficulty}}"

Please generate the following types of questions:
1.  **Multiple Choice Questions (5 questions):** Each with four options and a clear correct answer.
2.  **Short Answer Questions (5 questions):** Questions that require a brief, concise answer. Provide a model answer for each.
3.  **Long Answer Questions (3 questions):** Questions that require a more detailed, explanatory answer. Provide a comprehensive model answer for each.
4.  **Numerical Problems (3 problems):** If the subject is Math, Physics, or Chemistry, create numerical problems. If not applicable, return an empty array. Provide a full, step-by-step solution for each problem.

Ensure the questions are relevant to the topic and the difficulty level is appropriate. Format the answers clearly.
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
