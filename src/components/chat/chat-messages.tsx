'use client';

import { useEffect, useRef, useState } from 'react';
import type { Message as MessageType } from '@/lib/types';
import Message from './message';
import ThinkingIndicator from './thinking-indicator';
import { Skeleton } from '@/components/ui/skeleton';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { getSummaryForText } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

interface ChatMessagesProps {
  messages: MessageType[];
  loading: boolean;
  isAiThinking: boolean;
}

export default function ChatMessages({
  messages,
  loading,
  isAiThinking,
}: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState<{ text: string; x: number; y: number } | null>(null);
  const [summary, setSummary] = useState<{title: string; content: string} | null>(null);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isAiThinking]);

  useEffect(() => {
    const handleMouseUp = () => {
      const currentSelection = window.getSelection();
      const selectedText = currentSelection?.toString().trim();

      if (selectedText && selectedText.length > 10) {
        const range = currentSelection!.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        setSelection({
          text: selectedText,
          x: rect.left + rect.width / 2,
          y: rect.top + window.scrollY,
        });
      } else {
        setSelection(null);
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleGenerateSummary = async () => {
    if (!selection) return;

    setIsSummaryLoading(true);
    setSelection(null);
    const result = await getSummaryForText(selection.text);
    setIsSummaryLoading(false);

    if (result.success && result.summary) {
      setSummary({title: 'Summary', content: result.summary});
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  if (loading) {
    return (
      <div className="flex-1 p-6 space-y-4">
        <Skeleton className="h-16 w-3/5" />
        <Skeleton className="h-16 w-3/5 ml-auto" />
        <Skeleton className="h-16 w-3/5" />
      </div>
    );
  }

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 relative">
      <div className="space-y-6">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        {isAiThinking && <ThinkingIndicator />}
      </div>
      
      {selection && (
        <Popover open={!!selection} onOpenChange={() => setSelection(null)}>
            <PopoverTrigger asChild>
                <div style={{ position: 'absolute', left: selection.x, top: selection.y, transform: 'translate(-50%, -120%)' }} />
            </PopoverTrigger>
            <PopoverContent className="w-auto p-1">
                <Button onClick={handleGenerateSummary} size="sm" disabled={isSummaryLoading}>
                    {isSummaryLoading ? 'Generating...' : 'Generate Summary'}
                </Button>
            </PopoverContent>
        </Popover>
      )}

      <Dialog open={!!summary} onOpenChange={() => setSummary(null)}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>{summary?.title}</DialogTitle>
            </DialogHeader>
            <DialogDescription className="max-h-[60vh] overflow-y-auto whitespace-pre-wrap">
                {summary?.content}
            </DialogDescription>
        </DialogContent>
      </Dialog>
    </div>
  );
}
