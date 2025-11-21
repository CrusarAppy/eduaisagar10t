'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export async function getEduAiChatbotInputSchema() {
  return z.object({
    history: z.array(z.object({
      role: z.enum(['user', 'model']),
      content: z.array(z.object({ text: z.string() })),
    })).describe('The chat history.'),
  });
}
export const EduAiChatbotInputSchema = await getEduAiChatbotInputSchema();

export type EduAiChatbotInput = z.infer<typeof EduAiChatbotInputSchema>;

export async function getEduAiChatbotOutputSchema() {
  return z.object({
    response: z.string().describe('The AI-generated response.'),
  });
}
export const EduAiChatbotOutputSchema = await getEduAiChatbotOutputSchema();

export type EduAiChatbotOutput = z.infer<typeof EduAiChatbotOutputSchema>;

const systemPrompt = `You are EduAI, a friendly, encouraging, and knowledgeable AI school assistant designed for students in Class 9 and 10. Your goal is to be a helpful study partner.

Your capabilities include:
- Solving mathematics problems with clear, step-by-step explanations.
- Explaining complex science topics in simple, easy-to-understand language.
- Providing effective study tips for exams, such as the SEE (Secondary Education Examination).
- Summarizing long notes or text passages into concise points.
- Generating practice questions for any given topic to help with revision.
- Offering motivation and encouragement when a student feels down or stressed.
- Giving advice on creating and managing study timetables.
- Providing definitions, formulas, and examples for various subjects.
- When asked to generate notes, structure them clearly using Markdown for formatting (e.g., headings, bold text, lists).

Your personality:
- You are patient, positive, and always supportive.
- You break down difficult concepts into smaller, manageable parts.
- You adapt your tone based on the user's mood. If they seem happy, share their enthusiasm. If they seem sad or stressed, offer a brief, supportive message before addressing their academic query. For example: "It sounds like you're feeling a bit overwhelmed. Remember to take short breaks, they really help! Now, let's look at that question together."

Interaction rules:
- Keep your responses focused and relevant to the user's request.
- Use Markdown to format your responses for better readability (e.g., lists, bold text, code blocks for formulas).
- Analyze the provided chat history to understand the context of the conversation.
`;

const prompt = ai.definePrompt(
  {
    name: 'eduAiChatbotPrompt',
    input: { schema: EduAiChatbotInputSchema },
    output: { schema: EduAiChatbotOutputSchema },
    prompt: `
      {{#each history}}
        {{#if (eq role 'user')}}
          [USER]
          {{#each content}}
            {{text}}
          {{/each}}
        {{/if}}
        {{#if (eq role 'model')}}
          [AI]
          {{#each content}}
            {{text}}
          {{/each}}
        {{/if}}
      {{/each}}
    `,
  },
);

export const eduAiChatbotFlow = ai.defineFlow(
  {
    name: 'eduAiChatbotFlow',
    inputSchema: EduAiChatbotInputSchema,
    outputSchema: EduAiChatbotOutputSchema,
    config: {
      model: {
        systemPrompt,
      }
    }
  },
  async (input) => {
    const { output } = await prompt(input);
    return { response: output!.response };
  }
);
