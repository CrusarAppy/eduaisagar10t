'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { getMessagesStream, addMessage } from '@/lib/firestore';
import type { Message } from '@/lib/types';
import { getAiResponse } from '@/app/actions';
import ChatHeader from './chat-header';
import ChatMessages from './chat-messages';
import ChatInput from './chat-input';

export default function ChatView() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAiThinking, setIsAiThinking] = useState(false);

  useEffect(() => {
    if (user) {
      setLoading(true);
      const unsubscribe = getMessagesStream(user.uid, (newMessages) => {
        setMessages(newMessages);
        setLoading(false);
      });
      return () => unsubscribe();
    }
  }, [user]);

  const handleSendMessage = async (text: string) => {
    if (!user) return;

    // Add user message to firestore (and optimistically to local state)
    await addMessage(user.uid, text, 'user');

    setIsAiThinking(true);

    // Get current messages to send as history.
    // Firestore onSnapshot will update the list, but we can grab the current state
    // to avoid waiting for the round trip.
    const currentMessages = [...messages, { text, sender: 'user', id: 'temp-user', userId: user.uid, timestamp: new Date() } as any];

    const aiResult = await getAiResponse(currentMessages);

    if (aiResult.success && aiResult.response) {
      await addMessage(user.uid, aiResult.response, 'ai');
    } else {
      // Handle error case, maybe add an error message to the chat
      await addMessage(
        user.uid,
        aiResult.error || 'Something went wrong.',
        'ai'
      );
    }
    setIsAiThinking(false);
  };

  const getNotesText = () => {
    const notes = messages
      .filter(
        (msg) =>
          msg.sender === 'ai' &&
          /(\n#+\s|^\s*[\*\-\+]\s|^\s*\d+\.\s)/m.test(msg.text)
      )
      .map((msg) => {
        const timestamp = msg.timestamp
          ? msg.timestamp.toDate().toLocaleString()
          : 'current session';
        return `## Note from ${timestamp}\n\n${msg.text}`;
      })
      .join('\n\n---\n\n');
    
    if (!notes) {
      return '';
    }

    return `# EduAI Notes\n\n${notes}`;
  };

  return (
    <div className="flex flex-col h-full bg-secondary/50">
      {user && <ChatHeader userId={user.uid} getNotesText={getNotesText} />}
      <ChatMessages messages={messages} loading={loading} isAiThinking={isAiThinking} />
      <ChatInput onSendMessage={handleSendMessage} disabled={isAiThinking} />
    </div>
  );
}
