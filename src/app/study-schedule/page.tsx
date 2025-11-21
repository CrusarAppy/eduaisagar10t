'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CalendarDays, RefreshCw } from 'lucide-react';
import { saveHistory } from '@/lib/firestore';
import { useToast } from '@/hooks/use-toast';

const studyTopics: Record<string, string[]> = {
    "Computer Network": [
        "Definition of Network",
        "Types of Networks (LAN, MAN, WAN)",
        "Advantages of Network",
        "Resource Sharing"
    ],
    "Internet": [
        "Definition of Internet",
        "Uses of Internet",
        "Internet Services (WWW, FTP)",
        "Advantages & Disadvantages"
    ],
    "Artificial Intelligence": [
        "Definition of AI",
        "Functions of AI",
        "Examples of AI",
        "AI in Daily life"
    ],
    "Data Structure (Stack)": [
        "Definition of Stack",
        "LIFO Concept",
        "Operations (push, pop, peek)",
        "Real-life Examples"
    ],
    "C++ Class & Object": [
        "Definition of Class",
        "Definition of Object",
        "Data Members & Member Functions",
        "Simple Class Program"
    ]
};

type ScheduleItem = {
    subject: string;
    topic: string;
};

function generateDailySchedule(): ScheduleItem[] {
    const schedule: ScheduleItem[] = [];
    for (const subject in studyTopics) {
        const topics = studyTopics[subject];
        // A simple pseudo-random number generator that works on the server and client
        const index = Math.floor((new Date().getMilliseconds() / 1000) * topics.length);
        const randomTopic = topics[index];
        schedule.push({ subject, topic: randomTopic });
    }
    return schedule;
}


export default function StudySchedulePage() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setSchedule(generateDailySchedule());
    await saveHistory('All Topics', 'schedule');
    toast({ title: 'Activity Saved', description: 'Saved "Viewed Daily Schedule" to history.' });
  };

  useEffect(() => {
    const generateOnLoad = async () => {
        setSchedule(generateDailySchedule());
        await saveHistory('All Topics', 'schedule');
    }
    generateOnLoad();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Offline Daily Study Schedule</h1>
        <p className="text-muted-foreground">
          Get a random study schedule for today.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-6 w-6 text-primary" />
              <CardTitle>Today's Study Plan</CardTitle>
            </div>
            <Button onClick={handleGenerate}>
              <RefreshCw className="mr-2" />
              Generate New Schedule
            </Button>
          </div>
          <CardDescription>
            Here is a randomly selected topic for each subject to help you study.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[40%]">Subject</TableHead>
                    <TableHead>Topic for Today</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {schedule.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{item.subject}</TableCell>
                            <TableCell>{item.topic}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
