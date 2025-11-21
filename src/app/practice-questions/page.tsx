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
import { FileQuestion } from 'lucide-react';
import { saveHistory } from '@/lib/firestore';
import { useToast } from '@/hooks/use-toast';

const questionsDb: Record<string, string[]> = {
  "computer network": [
    "1. What is a computer network?",
    "2. Write any two advantages of computer networks.",
    "3. Define LAN, MAN, and WAN.",
    "4. What is resource sharing?",
    "5. Name any two uses of computer networks."
  ],
  "internet": [
    "1. What is the Internet?",
    "2. Write any two uses of the Internet.",
    "3. What is WWW?",
    "4. What are internet services? Name any two.",
    "5. Write any two disadvantages of the Internet."
  ],
  "artificial intelligence": [
    "1. What is Artificial Intelligence?",
    "2. Write any two examples of AI.",
    "3. What are the functions of AI?",
    "4. Define machine learning.",
    "5. Where is AI used in daily life?"
  ],
  "stack": [
    "1. What is a stack?",
    "2. What does LIFO stand for?",
    "3. Write any two stack operations.",
    "4. Give one real-life example of a stack.",
    "5. What is push()?"
  ],
  "class and object": [
    "1. What is a class in C++?",
    "2. Define an object.",
    "3. Write any difference between class and object.",
    "4. What is data member?",
    "5. What is member function?"
  ]
};

function getPracticeQuestions(topic: string): string[] | string {
  const normalizedTopic = topic.toLowerCase().trim();
  if (questionsDb[normalizedTopic]) {
    return questionsDb[normalizedTopic];
  }
  return "❌ Sorry, practice questions for this topic are not available.";
}


const formSchema = z.object({
  topic: z.string().min(2, { message: 'Topic must be at least 2 characters.' }),
});

type FormData = z.infer<typeof formSchema>;

export default function PracticeQuestionsPage() {
  const [questions, setQuestions] = useState<string[] | string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    const result = getPracticeQuestions(data.topic);
    setQuestions(result);
    await saveHistory(data.topic, 'practice');
    toast({ title: 'Activity Saved', description: `Saved "Practice Questions" for ${data.topic} to history.` });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Offline Practice Questions</h1>
        <p className="text-muted-foreground">
          Look up practice questions for various topics.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Find Questions</CardTitle>
          <CardDescription>
            Enter a topic like "internet" or "stack" to find questions.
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
                Find Questions
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {questions && (
        <Card>
          <CardHeader>
             <div className="flex items-center gap-2">
                <FileQuestion className="h-6 w-6 text-primary" />
                <CardTitle>Practice Questions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {typeof questions === 'string' ? (
              <p>{questions}</p>
            ) : (
              <div className="prose max-w-none">
                <ul className="list-none p-0">
                  {questions.map((q, index) => (
                    <li key={index} className="mb-2">{q}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
