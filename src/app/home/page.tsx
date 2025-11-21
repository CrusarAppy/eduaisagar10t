'use client';

import {
  Book,
  ClipboardList,
  FileQuestion,
  GraduationCap,
  History,
  CalendarDays,
} from 'lucide-react';
import Link from 'next/link';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const features = [
  {
    title: 'AI Notes Generator',
    description: 'Generate comprehensive notes on any topic.',
    icon: <Book className="h-8 w-8 text-primary" />,
    href: '/ai-notes-generator',
  },
  {
    title: 'Chapter Summary',
    description: 'Summarize long texts and paragraphs.',
    icon: <ClipboardList className="h-8 w-8 text-primary" />,
    href: '/chapter-summary',
  },
  {
    title: 'Practice Questions',
    description: 'Create practice questions for any chapter.',
    icon: <FileQuestion className="h-8 w-8 text-primary" />,
    href: '/practice-questions',
  },
  {
    title: 'AI Answer Checker',
    description: 'Get your answers checked by AI.',
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    href: '/ai-answer-checker',
  },
  {
    title: 'Daily Study Schedule',
    description: 'Let AI create a personalized study plan for you.',
    icon: <CalendarDays className="h-8 w-8 text-primary" />,
    href: '/study-schedule',
  },
  {
    title: 'Saved Notes / History',
    description: 'View your saved notes and history.',
    icon: <History className="h-8 w-8 text-primary" />,
    href: '/history',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome, Student!</h1>
          <p className="text-muted-foreground">
            What would you like to do today?
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.title}>
              <Card className="flex h-full flex-col justify-between transition-transform hover:scale-105 hover:shadow-lg dark:hover:shadow-primary/10">
                <CardHeader>
                  <div
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10"
                  >
                    {feature.icon}
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
    </div>
  );
}
