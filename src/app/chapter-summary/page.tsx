'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Copy } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getChapterSummary } from '@/app/actions';
import type { GenerateChapterSummaryOutput } from '@/ai/flows/generate-chapter-summary';

const formSchema = z.object({
  chapterText: z.string().min(50, { message: 'Please enter at least 50 characters to summarize.' }),
});

type FormData = z.infer<typeof formSchema>;

export default function ChapterSummaryPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<GenerateChapterSummaryOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      chapterText: 'The wave is a disturbance that travels through a medium, transferring energy from one point to another without any permanent displacement of the medium itself. The main purpose of studying waves is to understand how energy is transmitted. A key feature of waves is their ability to exhibit phenomena like reflection, refraction, diffraction, and interference. The definition of a wave includes properties like amplitude, wavelength, frequency, and speed. The effect of a medium on a wave is significant, as it can change the wave\'s speed and wavelength. The cause of most waves is a vibration or oscillation.',
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    setSummary(null);
    const result = await getChapterSummary(data.chapterText);
    if (result.success) {
      // The type assertion is safe because success: true guarantees the result is not an error
      setSummary(result as GenerateChapterSummaryOutput);
      toast({
        title: 'Summary Generated!',
        description: 'Your chapter summary is ready and saved to history.',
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

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Chapter Summary</h1>
        <p className="text-muted-foreground">
          Paste any text to generate a summary based on keywords.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Summarize Text</CardTitle>
          <CardDescription>
            Paste the chapter content below. A default text about 'Wave' from Science is provided.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="chapterText"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chapter Text</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your long text or paragraph here..."
                        className="min-h-[200px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Summary
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">Generating your summary, please wait...</p>
        </div>
      )}

      {summary && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <div>
              <div className="prose max-w-none relative">
                 <p dangerouslySetInnerHTML={{ __html: summary.summary.replace(/\n/g, '<br />') }} />
                 <Button variant="ghost" size="icon" className="absolute top-0 right-0" onClick={() => handleCopy(summary.summary)}>
                    <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
