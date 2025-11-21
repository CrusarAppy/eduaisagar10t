import type { Timestamp } from 'firebase/firestore';
import type { GeneratePracticeQuestionsOutput } from '@/ai/flows/generate-practice-questions';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Timestamp;
  userId: string;
}

export interface Note {
    id: string;
    subject: string;
    chapter: string;
    content: any; // Simplified for new offline notes
    timestamp: Timestamp;
}

export interface Summary {
    id: string;
    type: 'summary';
    text: string;
    originalText: string;
    timestamp: Timestamp;
}

export interface QuestionSet {
    id: string;
    type: 'questions';
    subject: string;
    chapter: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    questions: GeneratePracticeQuestionsOutput;
    timestamp: Timestamp;
}

export type HistoryItem = Summary | QuestionSet;


export interface Analysis {
    id: string;
    question: string;
    user_answer: string;
    score: number;
    suggestions: string;
}

export interface StudyPlan {
    id: string;
    dailyTasks: Record<string, any>;
    timetable: Record<string, any>;
    examDate: Timestamp;
}
