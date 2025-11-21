'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, ListTodo, Lightbulb } from 'lucide-react';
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
import { getStudySchedule, type GenerateStudyScheduleOutput } from '@/app/actions';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const formSchema = z.object({
  subjects: z.string().min(3, { message: 'Enter at least one subject.' }),
  hoursPerDay: z.coerce.number().min(1, 'Must be at least 1 hour.').max(12, 'Cannot exceed 12 hours.'),
  goal: z.string().min(5, { message: 'Goal must be at least 5 characters.' }),
});

type FormData = z.infer<typeof formSchema>;

export default function StudySchedulePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [schedule, setSchedule] = useState<GenerateStudyScheduleOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subjects: 'Math, Science, English, History',
      hoursPerDay: 4,
      goal: 'Prepare for final exams',
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    setSchedule(null);
    const subjectsArray = data.subjects.split(',').map(s => s.trim()).filter(s => s);
    
    if(subjectsArray.length === 0) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Please enter at least one subject.',
        });
        setIsLoading(false);
        return;
    }

    const result = await getStudySchedule(subjectsArray, data.hoursPerDay, data.goal);

    if (result.success) {
      setSchedule(result);
      toast({
        title: 'Schedule Generated!',
        description: 'Your personalized study plan is ready.',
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
        <h1 className="text-3xl font-bold">AI Study Schedule Planner</h1>
        <p className="text-muted-foreground">
          Let AI create a personalized daily study plan for you.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create Your Schedule</CardTitle>
          <CardDescription>
            Fill in your subjects, study hours, and goals below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="subjects"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subjects (comma-separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Math, Science, English" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="hoursPerDay"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Study Hours Per Day</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 4" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="goal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Goal</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Prepare for final exams" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Schedule
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
         <div className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">Generating your schedule, please wait...</p>
        </div>
      )}

      {schedule && (
        <div className="grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col">
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <ListTodo className="h-6 w-6 text-primary" />
                        <CardTitle>Your Daily Study Plan</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[30%]">Time</TableHead>
                            <TableHead className="w-[30%]">Subject</TableHead>
                            <TableHead>Task</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {schedule.schedule.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{item.time}</TableCell>
                                    <TableCell>{item.subject}</TableCell>
                                    <TableCell>{item.task}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Lightbulb className="h-6 w-6 text-yellow-500" />
                        <CardTitle>Study Tips</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc space-y-2 pl-5">
                        {schedule.tips.map((tip, index) => (
                            <li key={index}>{tip}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
