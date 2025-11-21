import {
  addDoc,
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  getDocs,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Message } from './types';

const CHAT_ID = 'default'; // Assuming one main chat per user for simplicity

// Get the stream of messages for a user
export const getMessagesStream = (
  userId: string,
  callback: (messages: Message[]) => void
) => {
  const messagesCol = collection(
    db,
    `users/${userId}/chats/${CHAT_ID}/messages`
  );
  const q = query(messagesCol, orderBy('timestamp', 'asc'));

  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Message[];
    callback(messages);
  });
};

// Add a new message to the user's chat
export const addMessage = async (
  userId: string,
  text: string,
  sender: 'user' | 'ai'
) => {
  const messagesCol = collection(
    db,
    `users/${userId}/chats/${CHAT_ID}/messages`
  );
  await addDoc(messagesCol, {
    userId,
    text,
    sender,
    timestamp: serverTimestamp(),
  });
};

// Clear all messages for a user
export const clearChatHistory = async (userId: string) => {
  const messagesCol = collection(
    db,
    `users/${userId}/chats/${CHAT_ID}/messages`
  );
  const q = query(messagesCol);
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return;
  }

  const batch = writeBatch(db);
  snapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
  });

  await batch.commit();
};
