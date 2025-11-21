'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { getPracticeQuestions, type GeneratePracticeQuestionsOutput } from '@/app/actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const formSchema = z.object({
  subject: z.string().min(2, { message: 'Subject must be at least 2 characters.' }),
  chapter: z.string().min(2, { message: 'Chapter must be at least 2 characters.' }),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
});

type FormData = z.infer<typeof formSchema>;

export default function PracticeQuestionsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<GeneratePracticeQuestionsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: '',
      chapter: '',
      difficulty: 'Medium',
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    setQuestions(null);
    const result = await getPracticeQuestions(data.subject, data.chapter, data.difficulty);
    if (result.success) {
      setQuestions(result);
      toast({
        title: 'Questions Generated!',
        description: 'Your practice questions are ready.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Practice Questions Generator</h1>
        <p className="text-muted-foreground">
          Create practice questions for any chapter and difficulty level.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Questions</CardTitle>
          <CardDescription>
            Select your subject, chapter, and difficulty.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Math" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="chapter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chapter</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Algebra" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="difficulty"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Difficulty</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a difficulty" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Easy">Easy</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Questions
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
         <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">Generating your questions, please wait...</p>
        </div>
      )}

      {questions && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Practice Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {questions.mcqs.length > 0 && (
                <AccordionItem value="mcqs">
                  <AccordionTrigger className="text-lg font-semibold">Multiple Choice Questions</AccordionTrigger>
                  <AccordionContent>
                    {questions.mcqs.map((mcq, index) => (
                      <div key={index} className="mb-4">
                        <p><strong>Q:</strong> {mcq.question}</p>
                        <ul className="list-disc pl-5">
                          {mcq.options.map((opt, i) => <li key={i}>{opt}</li>)}
                        </ul>
                        <p className="text-green-600"><strong>Answer:</strong> {mcq.answer}</p>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              )}
              {questions.shortQuestions.length > 0 && (
                <AccordionItem value="short-questions">
                  <AccordionTrigger className="text-lg font-semibold">Short Questions</AccordionTrigger>
                  <AccordionContent>
                    {questions.shortQuestions.map((q, index) => (
                      <div key={index} className="mb-4">
                        <p><strong>Q:</strong> {q.question}</p>
                        <p className="text-green-600"><strong>Answer:</strong> {q.answer}</p>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              )}
               {questions.longQuestions.length > 0 && (
                <AccordionItem value="long-questions">
                  <AccordionTrigger className="text-lg font-semibold">Long Questions</AccordionTrigger>
                  <AccordionContent>
                    {questions.longQuestions.map((q, index) => (
                      <div key={index} className="mb-4">
                        <p><strong>Q:</strong> {q.question}</p>
                        <p className="text-green-600"><strong>Answer:</strong><br/> <span dangerouslySetInnerHTML={{ __html: q.answer.replace(/\n/g, '<br />') }}/></p>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              )}
              {questions.numericalProblems.length > 0 && (
                <AccordionItem value="numerical-problems">
                  <AccordionTrigger className="text-lg font-semibold">Numerical Problems</AccordionTrigger>
                  <AccordionContent>
                    {questions.numericalProblems.map((q, index) => (
                      <div key={index} className="mb-4">
                        <p><strong>Q:</strong> {q.question}</p>
                        <p className="text-green-600"><strong>Answer:</strong><br/> <span dangerouslySetInnerHTML={{ __html: q.answer.replace(/\n/g, '<br />') }}/></p>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              )}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
