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
import { useToast } from '@/hooks/use-toast';
import { getNotes, type GenerateNotesOutput } from '@/app/actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const formSchema = z.object({
  subject: z.string().min(2, { message: 'Subject must be at least 2 characters.' }),
  chapter: z.string().min(2, { message: 'Chapter must be at least 2 characters.' }),
});

type FormData = z.infer<typeof formSchema>;

export default function AINotesGeneratorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedNotes, setGeneratedNotes] = useState<GenerateNotesOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: '',
      chapter: '',
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    setGeneratedNotes(null);
    const result = await getNotes(data.subject, data.chapter);
    if (result.success) {
      setGeneratedNotes(result);
      toast({
        title: 'Notes Generated!',
        description: 'Your study notes are ready.',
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
        <h1 className="text-3xl font-bold">AI Notes Generator</h1>
        <p className="text-muted-foreground">
          Enter a subject and chapter to generate detailed study notes.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Notes</CardTitle>
          <CardDescription>
            Fill in the details below to get started.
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
                      <Input placeholder="e.g., Science" {...field} />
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
                      <Input placeholder="e.g., Light and Optics" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Notes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">Generating your notes, please wait...</p>
        </div>
      )}

      {generatedNotes && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Notes</CardTitle>
            <CardDescription>
              Here are the notes for &quot;{form.getValues('chapter')}&quot; in {form.getValues('subject')}.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" defaultValue={['short-notes', 'long-notes']} className="w-full">
              <AccordionItem value="short-notes">
                <AccordionTrigger className="text-lg font-semibold">Short Notes</AccordionTrigger>
                <AccordionContent className="prose max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: generatedNotes.shortNotes.replace(/\n/g, '<br />') }} />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="long-notes">
                <AccordionTrigger className="text-lg font-semibold">Long Notes</AccordionTrigger>
                <AccordionContent className="prose max-w-none">
                   <div dangerouslySetInnerHTML={{ __html: generatedNotes.longNotes.replace(/\n/g, '<br />') }} />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="definitions">
                <AccordionTrigger className="text-lg font-semibold">Definitions</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {generatedNotes.definitions.map((def, index) => (
                      <li key={index}>
                        <strong>{def.term}:</strong> {def.definition}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              {generatedNotes.formulas && generatedNotes.formulas.length > 0 && (
                <AccordionItem value="formulas">
                  <AccordionTrigger className="text-lg font-semibold">Formulas</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2">
                      {generatedNotes.formulas.map((form, index) => (
                        <li key={index}>
                          <strong>{form.formula}:</strong> {form.explanation}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              )}
               <AccordionItem value="examples">
                <AccordionTrigger className="text-lg font-semibold">Examples</AccordionTrigger>
                <AccordionContent className="prose max-w-none">
                  <ul className="space-y-2">
                    {generatedNotes.examples.map((ex, index) => (
                      <li key={index}>
                        <strong>{ex.example}:</strong> <div dangerouslySetInnerHTML={{ __html: ex.explanation.replace(/\n/g, '<br />') }} />
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="see-points">
                <AccordionTrigger className="text-lg font-semibold">Important for SEE Exam</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc space-y-1 pl-4">
                    {generatedNotes.seePoints.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
