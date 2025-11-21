'use server';

import {
  generateChapterSummary,
  type GenerateChapterSummaryInput,
} from '@/ai/flows/generate-chapter-summary';
import {
  generateNotes,
  type GenerateNotesInput,
} from '@/ai/flows/generate-notes';
import {
  generatePracticeQuestions,
  type GeneratePracticeQuestionsInput,
} from '@/ai/flows/generate-practice-questions';
import {
  summarizeSelectedText,
  type SummarizeSelectedTextInput,
} from '@/ai/flows/summarize-selected-text';
import { clearChatHistory } from '@/lib/firestore';

// Hardcoded user ID for guest access
const GUEST_USER_ID = 'guest_user';

export async function handleClearChat() {
  try {
    await clearChatHistory(GUEST_USER_ID);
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

export async function getChapterSummary(text: string) {
  try {
    const input: GenerateChapterSummaryInput = { chapterText: text };
    const result = await generateChapterSummary(input);
    return { success: true, ...result };
  } catch (error) {
    console.error('Chapter summarization error:', error);
    return {
      success: false,
      error: 'Sorry, I could not summarize the chapter.',
    };
  }
}

export async function getNotes(subject: string, chapter: string) {
  try {
    const input: GenerateNotesInput = { subject, chapter };
    const result = await generateNotes(input);
    return { success: true, ...result };
  } catch (error) {
    console.error('Notes generation error:', error);
    return {
      success: false,
      error: 'Sorry, I could not generate notes.',
    };
  }
}

export async function getPracticeQuestions(
  subject: string,
  chapter: string,
  difficulty: 'Easy' | 'Medium' | 'Hard'
) {
  try {
    const input: GeneratePracticeQuestionsInput = {
      subject,
      chapter,
      difficulty,
    };
    const result = await generatePracticeQuestions(input);
    return { success: true, ...result };
  } catch (error) {
    console.error('Practice questions generation error:', error);
    return {
      success: false,
      error: 'Sorry, I could not generate practice questions.',
    };
  }
}
