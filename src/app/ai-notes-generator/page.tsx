'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { BookText } from 'lucide-react';
import { saveHistory } from '@/lib/firestore';
import { useToast } from '@/hooks/use-toast';

// Pre-made notes based on the provided Python script
const notesDb: Record<string, string> = {
  "computer network": `
📘 Computer Network
A computer network is a group of computers connected to share data and resources.
Types: LAN, MAN, WAN
Advantages: Communication, resource sharing, speed, cost saving.
`,
  "internet": `
📘 Internet
The internet is a global network connecting millions of computers worldwide.
Uses: Email, social media, online learning, cloud storage.
Services: WWW, Email, FTP, Telnet, Chat.
`,
  "artificial intelligence": `
📘 Artificial Intelligence (AI)
AI is the ability of machines to perform tasks that require human intelligence.
Functions: Learning, reasoning, problem solving, decision making.
Examples: Chatbots, face recognition, self-driving cars.
`,
  "stack": `
📘 Data Structure – Stack
A stack is a LIFO (Last In First Out) data structure.
Operations: push(), pop(), peek()
Example: Stack of plates.
`,
  "class and object": `
📘 C++ – Class & Object
Class = Blueprint of data & functions.
Object = Instance of a a class.
Example:
class Student { };
`,
};

function getNotes(topic: string): string {
  const normalizedTopic = topic.toLowerCase().trim();
  if (notesDb[normalizedTopic]) {
    return notesDb[normalizedTopic];
  } else {
    return "❌ Sorry, notes for this topic are not available.";
  }
}

const formSchema = z.object({
  topic: z.string().min(2, { message: 'Topic must be at least 2 characters.' }),
});

type FormData = z.infer<typeof formSchema>;

export default function NotesLookupPage() {
  const [notes, setNotes] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    const result = getNotes(data.topic);
    setNotes(result);
    await saveHistory(data.topic, 'notes');
    toast({ title: 'Activity Saved', description: `Saved "Viewed Notes" for ${data.topic} to history.` });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Offline Notes Finder</h1>
        <p className="text-muted-foreground">
          Look up pre-written notes for various topics.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Find Notes</CardTitle>
          <CardDescription>
            Enter a topic like "internet" or "stack" to find notes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Computer Network" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">
                Find Notes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {notes && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
                <BookText className="h-6 w-6 text-primary" />
                <CardTitle>Result</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none whitespace-pre-wrap">
              {notes}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
