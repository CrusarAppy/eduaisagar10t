import type { Timestamp } from 'firebase/firestore';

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
    content: Record<string, any>;
    timestamp: Timestamp;
}

export interface Summary {
    id: string;
    text: string;
    type: 'short' | 'detailed';
    timestamp: Timestamp;
}

export interface QuestionSet {
    id: string;
    subject: string;
    chapter: string;
    questions: Record<string, any>;
    answers: Record<string, any>;
    timestamp: Timestamp;
}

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
