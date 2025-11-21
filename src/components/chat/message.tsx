'use client';

import { formatDistanceToNow } from 'date-fns';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface MessageProps {
  message: Message;
}

export default function Message({ message }: MessageProps) {
  const isUser = message.sender === 'user';
  const timestamp = message.timestamp
    ? formatDistanceToNow(message.timestamp.toDate(), { addSuffix: true })
    : 'Just now';

  return (
    <div
      className={cn(
        'flex items-end gap-3',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!isUser && (
        <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 6 0 0 0 12 0v-3.5"/></svg>
            </AvatarFallback>
        </Avatar>
      )}
      <div className={cn('max-w-md lg:max-w-xl rounded-lg p-3 shadow-md message-content', {
        'bg-primary text-primary-foreground': isUser,
        'bg-background': !isUser,
      })}>
        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
        <p className={cn('text-xs mt-2', isUser ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
            {timestamp}
        </p>
      </div>
    </div>
  );
}
