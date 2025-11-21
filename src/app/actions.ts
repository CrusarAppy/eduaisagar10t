
'use server';

import {
  generateChapterSummary,
  type GenerateChapterSummaryOutput,
} from '@/ai/flows/generate-chapter-summary';
import {
  generateNotes,
  type GenerateNotesOutput,
} from '@/ai/flows/generate-notes';
import {
  generatePracticeQuestions,
  type GeneratePracticeQuestionsOutput,
} from '@/ai/flows/generate-practice-questions';
import {
    generateStudySchedule,
    type GenerateStudyScheduleOutput,
} from '@/ai/flows/generate-study-schedule';
import {
  summarizeSelectedText,
} from '@/ai/flows/summarize-selected-text';
import { saveNote, saveQuestionSet, saveSummary } from '@/lib/firestore';

export async function getSummaryForText(text: string) {
  try {
    const input = { selectedText: text };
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

export async function getChapterSummary(text: string): Promise<{ success: boolean } & (GenerateChapterSummaryOutput | { error: string })> {
  try {
    const input = { chapterText: text };
    const result = await generateChapterSummary(input);
    
    // Save the detailed summary to Firestore
    await saveSummary({
      text: result.summary,
      type: 'detailed',
      originalText: text,
    });

    return { success: true, ...result };
  } catch (error) {
    console.error('Chapter summarization error:', error);
    return {
      success: false,
      error: 'Sorry, I could not summarize the chapter.',
    };
  }
}

export async function getNotes(subject: string, chapter: string): Promise<{ success: boolean } & (GenerateNotesOutput | { error: string })> {
  try {
    const input = { subject, chapter };
    const result = await generateNotes(input);
    
    await saveNote({
      subject,
      chapter,
      content: result,
    });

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
): Promise<{ success: boolean } & (GeneratePracticeQuestionsOutput | { error: string })> {
  try {
    const input = {
      subject,
      chapter,
      difficulty,
    };
    const result = await generatePracticeQuestions(input);
    
    await saveQuestionSet({
      subject,
      chapter,
      difficulty,
      questions: result,
    });

    return { success: true, ...result };
  } catch (error) {
    console.error('Practice questions generation error:', error);
    return {
      success: false,
      error: 'Sorry, I could not generate practice questions.',
    };
  }
}

export async function getStudySchedule(
    subjects: string[],
    hoursPerDay: number,
    goal: string,
): Promise<{ success: boolean } & (GenerateStudyScheduleOutput | { error: string })> {
    try {
        const input = { subjects, hoursPerDay, goal };
        const result = await generateStudySchedule(input);
        // Note: We are not saving the schedule to Firestore in this version.
        return { success: true, ...result };
    } catch (error) {
        console.error('Study schedule generation error:', error);
        return {
            success: false,
            error: 'Sorry, I could not generate a study schedule.',
        };
    }
}
