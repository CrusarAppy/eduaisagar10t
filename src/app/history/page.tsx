'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { getHistory } from '@/lib/firestore';
import type { HistoryItem } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { ClipboardList, FileQuestion, History as HistoryIcon, BookOpen, Calendar, Edit } from 'lucide-react';

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = getHistory((items) => {
      setHistory(items);
      setIsLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const renderIcon = (type: HistoryItem['type']) => {
    switch (type) {
      case 'notes':
        return <BookOpen className="h-6 w-6 text-primary" />;
      case 'practice':
        return <FileQuestion className="h-6 w-6 text-primary" />;
      case 'schedule':
        return <Calendar className="h-6 w-6 text-primary" />;
      case 'summary':
        return <Edit className="h-6 w-6 text-primary" />;
      default:
        return <HistoryIcon className="h-6 w-6 text-primary" />;
    }
  }

  const renderContent = (item: HistoryItem) => {
    let actionText = '';
    let topicText = '';

    switch(item.type) {
        case 'notes':
            actionText = 'Viewed Notes';
            topicText = `Topic: ${item.topic}`;
            break;
        case 'practice':
            actionText = 'Generated Practice Questions';
            topicText = `Topic: ${item.topic}`;
            break;
        case 'schedule':
            actionText = 'Generated Daily Schedule';
            topicText = `For all topics`;
            break;
        case 'summary':
            actionText = 'Generated Summary';
            topicText = `From provided text.`;
            break;
    }

    return (
        <div>
            <p className="font-semibold">{actionText}</p>
            <p className="text-sm text-muted-foreground">{topicText}</p>
        </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Saved Notes / History</h1>
        <p className="text-muted-foreground">
          Review your previously generated summaries and practice questions.
        </p>
      </div>

      <Card>
        <CardHeader>
            <div className="flex items-center gap-2">
                <HistoryIcon className="h-6 w-6 text-primary" />
                <CardTitle>Your Activity</CardTitle>
            </div>
          <CardDescription>
            Here is a log of your recent activity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          ) : history.length > 0 ? (
            <div className="space-y-4">
              {history.map((item) => (
                <div key={item.id} className="flex items-start gap-4 rounded-lg border p-4">
                  <div className="mt-1">
                    {renderIcon(item.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                        {renderContent(item)}
                        <p className="text-xs text-muted-foreground whitespace-nowrap">
                            {new Date(item.timestamp.seconds * 1000).toLocaleString()}
                        </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <p>No history found.</p>
              <p>Generate some notes, summaries, or questions to see them here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
