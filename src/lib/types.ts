import type { Timestamp } from 'firebase/firestore';

export type HistoryItemType = 'notes' | 'practice' | 'schedule' | 'summary';

export interface BaseHistoryItem {
    id: string;
    type: HistoryItemType;
    topic: string;
    action: string;
    timestamp: Timestamp;
}

export interface NoteHistoryItem extends BaseHistoryItem {
    type: 'notes';
}
export interface PracticeHistoryItem extends BaseHistoryItem {
    type: 'practice';
}
export interface ScheduleHistoryItem extends BaseHistoryItem {
    type: 'schedule';
}

export interface SummaryHistoryItem extends BaseHistoryItem {
    type: 'summary';
}


export type HistoryItem = NoteHistoryItem | PracticeHistoryItem | ScheduleHistoryItem | SummaryHistoryItem;

// The following types are kept for reference but are not the primary history type
export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Timestamp;
  userId: string;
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
