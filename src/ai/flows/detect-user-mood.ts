
'use server';

/**
 * @fileOverview An AI agent that detects the user's mood and provides supportive messages.
 *
 * - detectUserMood - A function that handles the mood detection process.
 * - DetectUserMoodInput - The input type for the detectUserMood function.
 * - DetectUserMoodOutput - The return type for the detectUserMood function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectUserMoodInputSchema = z.object({
  message: z.string().describe('The user message to analyze for mood.'),
});
export type DetectUserMoodInput = z.infer<typeof DetectUserMoodInputSchema>;

const DetectUserMoodOutputSchema = z.object({
  mood: z
    .string()
    .describe(
      'The detected mood of the user (e.g., happy, sad, stressed, neutral).'
    ),
  supportiveMessage: z
    .string()
    .describe('A supportive message tailored to the detected mood.'),
});
export type DetectUserMoodOutput = z.infer<typeof DetectUserMoodOutputSchema>;

export async function detectUserMood(input: DetectUserMoodInput): Promise<DetectUserMoodOutput> {
  return detectUserMoodFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectUserMoodPrompt',
  input: {schema: DetectUserMoodInputSchema},
  output: {schema: DetectUserMoodOutputSchema},
  prompt: `You are an AI assistant designed to detect the mood of the user from their messages and provide supportive responses.

Message: {{{message}}}

Detect the user's mood and provide a supportive message based on the detected mood. Focus on moods such as happy, sad, stressed, and neutral. If no mood is detected, respond with neutral.
`,
});

const detectUserMoodFlow = ai.defineFlow(
  {
    name: 'detectUserMoodFlow',
    inputSchema: DetectUserMoodInputSchema,
    outputSchema: DetectUserMoodOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
