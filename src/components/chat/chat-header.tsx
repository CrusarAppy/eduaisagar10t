'use client';

import { useState } from 'react';
import { LogOut, Trash2, FileText } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { handleClearChat } from '@/app/actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

interface ChatHeaderProps {
  userId: string;
  getNotesText: () => string;
}

export default function ChatHeader({ userId, getNotesText }: ChatHeaderProps) {
  const { toast } = useToast();
  const [isClearing, setIsClearing] = useState(false);

  const onClearChat = async () => {
    setIsClearing(true);
    const result = await handleClearChat(userId);
    if (result.success) {
      toast({ title: 'Success', description: 'Chat history cleared.' });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
    setIsClearing(false);
  };
  
  const onDownloadNotes = () => {
    const notesText = getNotesText();
    if (!notesText.trim()) {
      toast({
        variant: 'destructive',
        title: 'No Notes Found',
        description: 'The AI has not generated any formatted notes in this chat yet.',
      });
      return;
    }

    const blob = new Blob([notesText], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'EduAI-notes.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: 'Success', description: 'Notes downloaded as a Markdown file.' });
  };

  return (
    <header className="flex items-center justify-between p-4 bg-background border-b shadow-sm">
        <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap text-primary"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 6 0 0 0 12 0v-3.5"/></svg>
            <h1 className="text-xl font-bold text-primary font-headline">EduAI</h1>
        </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onDownloadNotes} aria-label="Download Notes">
          <FileText className="h-5 w-5" />
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Clear Chat">
              <Trash2 className="h-5 w-5" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete your entire chat history. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onClearChat} disabled={isClearing}>
                {isClearing ? 'Clearing...' : 'Clear Chat'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button variant="ghost" size="icon" onClick={() => signOut(auth)} aria-label="Log Out">
          <LogOut className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
