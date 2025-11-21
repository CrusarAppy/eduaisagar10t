'use server';

import { eduAiChatbotFlow, type EduAiChatbotInput } from '@/ai/flows/edu-ai-chatbot';
import { clearChatHistory } from '@/lib/firestore';
import type { Message } from '@/lib/types';
import { summarizeSelectedText, type SummarizeSelectedTextInput } from '@/ai/flows/summarize-selected-text';


function formatHistoryForAI(history: Message[]): EduAiChatbotInput['history'] {
  return history.map((msg) => ({
    role: msg.sender === 'user' ? 'user' : 'model',
    content: [{ text: msg.text }],
  }));
}

export async function getAiResponse(history: Message[]) {
  try {
    const aiInput = { history: formatHistoryForAI(history) };
    const result = await eduAiChatbotFlow(aiInput);
    return { success: true, response: result.response };
  } catch (error) {
    console.error('AI response error:', error);
    return {
      success: false,
      error: 'Sorry, I encountered an error. Please try again.',
    };
  }
}

export async function handleClearChat(userId: string) {
  try {
    await clearChatHistory(userId);
    return { success: true };
  } catch (error) {
    console.error('Failed to clear chat:', error);
    return { success: false, error: 'Could not clear chat history.' };
  }
}

export async function getSummaryForText(text: string) {
    try {
      const input: SummarizeSelectedTextInput = { selectedText: text };
      const result = await summarizeSelectedText(input);
      return { success: true, summary: result.summary };
    } catch (error) {
      console.error('Summarization error:', error);
      return {
        success: false,
        error: 'Sorry, I could not summarize the text.',
      };
    }
  }
