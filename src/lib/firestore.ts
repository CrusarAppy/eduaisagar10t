import {
  addDoc,
  collection,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  getDocs,
  limit,
} from 'firebase/firestore';
import { db } from './firebase';
import type { HistoryItem, HistoryItemType } from './types';

// Hardcoded user ID for guest access
const GUEST_USER_ID = 'guest_user';

// Save a history event
export const saveHistory = async (topic: string, action: HistoryItemType) => {
  const historyCol = collection(db, `users/${GUEST_USER_ID}/history`);
  await addDoc(historyCol, {
    topic,
    action,
    type: action,
    timestamp: serverTimestamp(),
  });
};

// Get all history items
export const getHistory = (callback: (items: HistoryItem[]) => void) => {
  const historyCol = collection(db, `users/${GUEST_USER_ID}/history`);
  const q = query(historyCol, orderBy('timestamp', 'desc'), limit(50));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id,
    })) as HistoryItem[];
    callback(items);
  });

  return unsubscribe;
};
