'use client';

import { useEffect, useState } from 'react';
import { onSnapshot, collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Note } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Loader2 } from 'lucide-react';
import { format } from 'date-fns';

const GUEST_USER_ID = 'guest_user';

export default function AINotesHistoryPage() {
  const [notesHistory, setNotesHistory] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const notesCol = collection(db, `users/${GUEST_USER_ID}/notes`);
    const q = query(notesCol, orderBy('timestamp', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const notes = snapshot.docs.map(
          (doc) =>
            ({
              id: doc.id,
              ...doc.data(),
            } as Note)
        );
        setNotesHistory(notes);
        setIsLoading(false);
      },
      (error) => {
        console.error('Error fetching notes history:', error);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">AI Notes History</h1>
        <p className="text-muted-foreground">
          View all the notes you have generated.
        </p>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">Loading your notes history...</p>
        </div>
      )}

      {!isLoading && notesHistory.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              You haven&apos;t generated any notes yet.
            </p>
          </CardContent>
        </Card>
      )}

      {!isLoading && notesHistory.length > 0 && (
        <div className="space-y-4">
          {notesHistory.map((note) => (
            <Card key={note.id}>
              <CardHeader>
                <CardTitle>
                  {note.subject} - {note.chapter}
                </CardTitle>
                {note.timestamp && (
                  <CardDescription>
                    Generated on{' '}
                    {format(
                      (note.timestamp as any).toDate(),
                      'MMMM d, yyyy, h:mm a'
                    )}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <Accordion
                  type="multiple"
                  defaultValue={['short-notes']}
                  className="w-full"
                >
                  <AccordionItem value="short-notes">
                    <AccordionTrigger className="text-lg font-semibold">
                      Short Notes
                    </AccordionTrigger>
                    <AccordionContent className="prose max-w-none">
                      <div
                        dangerouslySetInnerHTML={{
                          __html: note.content.shortNotes.replace(/\n/g, '<br />'),
                        }}
                      />
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="long-notes">
                    <AccordionTrigger className="text-lg font-semibold">
                      Long Notes
                    </AccordionTrigger>
                    <AccordionContent className="prose max-w-none">
                      <div
                        dangerouslySetInnerHTML={{
                          __html: note.content.longNotes.replace(/\n/g, '<br />'),
                        }}
                      />
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="definitions">
                    <AccordionTrigger className="text-lg font-semibold">
                      Definitions
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2">
                        {note.content.definitions.map((def, index) => (
                          <li key={index}>
                            <strong>{def.term}:</strong> {def.definition}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  {note.content.formulas &&
                    note.content.formulas.length > 0 && (
                      <AccordionItem value="formulas">
                        <AccordionTrigger className="text-lg font-semibold">
                          Formulas
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2">
                            {note.content.formulas.map((form, index) => (
                              <li key={index}>
                                <strong>{form.formula}:</strong>{' '}
                                {form.explanation}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  <AccordionItem value="examples">
                    <AccordionTrigger className="text-lg font-semibold">
                      Examples
                    </AccordionTrigger>
                    <AccordionContent className="prose max-w-none">
                      <ul className="space-y-2">
                        {note.content.examples.map((ex, index) => (
                          <li key={index}>
                            <strong>{ex.example}:</strong>{' '}
                            <div
                              dangerouslySetInnerHTML={{
                                __html: ex.explanation.replace(/\n/g, '<br />'),
                              }}
                            />
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="see-points">
                    <AccordionTrigger className="text-lg font-semibold">
                      Important for SEE Exam
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="list-disc space-y-1 pl-4">
                        {note.content.seePoints.map((point, index) => (
                          <li key={index}>{point}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
