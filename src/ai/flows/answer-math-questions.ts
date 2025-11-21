
'use server';

/**
 * @fileOverview An AI agent for answering math questions.
 *
 * - answerMathQuestion - A function that handles answering math questions.
 * - AnswerMathQuestionInput - The input type for the answerMathQuestion function.
 * - AnswerMathQuestionOutput - The return type for the answerMathQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerMathQuestionInputSchema = z.object({
  question: z.string().describe('The math question to be answered.'),
});
export type AnswerMathQuestionInput = z.infer<typeof AnswerMathQuestionInputSchema>;

const AnswerMathQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the math question.'),
  explanation: z
    .string()
    .describe('A step-by-step explanation of how the answer was derived.'),
});
export type AnswerMathQuestionOutput = z.infer<typeof AnswerMathQuestionOutputSchema>;

export async function answerMathQuestion(input: AnswerMathQuestionInput): Promise<AnswerMathQuestionOutput> {
  return answerMathQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerMathQuestionPrompt',
  input: {schema: AnswerMathQuestionInputSchema},
  output: {schema: AnswerMathQuestionOutputSchema},
  prompt: `You are an expert math tutor specializing in class 9 and 10 mathematics.

You will use this information to answer the math question, and provide a step-by-step explanation of how you derived the answer.

Question: {{{question}}}`,
});

const answerMathQuestionFlow = ai.defineFlow(
  {
    name: 'answerMathQuestionFlow',
    inputSchema: AnswerMathQuestionInputSchema,
    outputSchema: AnswerMathQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
