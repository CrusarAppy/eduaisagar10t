import {
  addDoc,
  collection,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  getDocs,
  limit,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Message, Note, Summary, QuestionSet, HistoryItem } from './types';

// Hardcoded user ID for guest access
const GUEST_USER_ID = 'guest_user';

// Get the stream of messages for a user
export const getMessagesStream = (
  callback: (messages: Message[]) => void
) => {
  const messagesCol = collection(
    db,
    `users/${GUEST_USER_ID}/chats/default/messages`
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
  text: string,
  sender: 'user' | 'ai'
) => {
  const messagesCol = collection(
    db,
    `users/${GUEST_USER_ID}/chats/default/messages`
  );
  await addDoc(messagesCol, {
    userId: GUEST_USER_ID,
    text,
    sender,
    timestamp: serverTimestamp(),
  });
};

// Clear all messages for a user
export const clearChatHistory = async () => {
  const messagesCol = collection(
    db,
    `users/${GUEST_USER_ID}/chats/default/messages`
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

// Save generated notes
export const saveNote = async (noteData: Omit<Note, 'id' | 'timestamp'>) => {
  const notesCol = collection(db, `users/${GUEST_USER_ID}/notes`);
  await addDoc(notesCol, {
    ...noteData,
    timestamp: serverTimestamp(),
  });
};

// Save a generated summary
export const saveSummary = async (summaryData: Omit<Summary, 'id' | 'timestamp'>) => {
  const summariesCol = collection(db, `users/${GUEST_USER_ID}/summaries`);
  await addDoc(summariesCol, {
    ...summaryData,
    timestamp: serverTimestamp(),
  });
};

// Save a generated question set
export const saveQuestionSet = async (questionSetData: Omit<QuestionSet, 'id' | 'timestamp'>) => {
    const questionsCol = collection(db, `users/${GUEST_USER_ID}/questions`);
    await addDoc(questionsCol, {
        ...questionSetData,
        timestamp: serverTimestamp(),
    });
};

// Get all history items (summaries and questions)
export const getHistory = (callback: (items: HistoryItem[]) => void) => {
  const summariesCol = collection(db, `users/${GUEST_USER_ID}/summaries`);
  const questionsCol = collection(db, `users/${GUEST_USER_ID}/questions`);

  const qSummaries = query(summariesCol, orderBy('timestamp', 'desc'), limit(20));
  const qQuestions = query(questionsCol, orderBy('timestamp', 'desc'), limit(20));

  const unsubSummaries = onSnapshot(qSummaries, () => combineResults());
  const unsubQuestions = onSnapshot(qQuestions, () => combineResults());

  const combineResults = async () => {
    const [summariesSnap, questionsSnap] = await Promise.all([
      getDocs(qSummaries),
      getDocs(qQuestions),
    ]);

    const summaries = summariesSnap.docs.map(doc => ({ ...doc.data(), id: doc.id, type: 'summary' })) as Summary[];
    const questions = questionsSnap.docs.map(doc => ({ ...doc.data(), id: doc.id, type: 'questions' })) as QuestionSet[];

    const combined = [...summaries, ...questions];
    
    // Sort by timestamp descending
    combined.sort((a, b) => b.timestamp.seconds - a.timestamp.seconds);
    
    callback(combined.slice(0, 40) as HistoryItem[]);
  };

  // Initial call
  combineResults();

  // Return a function to unsubscribe from both listeners
  return () => {
    unsubSummaries();
    unsubQuestions();
  };
};
