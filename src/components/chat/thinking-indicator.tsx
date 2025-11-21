import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function ThinkingIndicator() {
  return (
    <div className={cn('flex items-end gap-3 justify-start')}>
        <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 6 0 0 0 12 0v-3.5"/></svg>
            </AvatarFallback>
        </Avatar>
      <div className={cn('max-w-md lg:max-w-xl rounded-lg p-3 shadow-md bg-background')}>
        <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-sm">AI is thinking</span>
            <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]"></span>
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]"></span>
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce"></span>
            </div>
        </div>
      </div>
    </div>
  );
}
