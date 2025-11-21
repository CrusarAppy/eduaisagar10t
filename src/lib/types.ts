import type { Timestamp } from 'firebase/firestore';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Timestamp;
  userId: string;
}
