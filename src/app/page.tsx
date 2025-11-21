'use client';

import {
  Book,
  ClipboardList,
  FileQuestion,
  GraduationCap,
  History,
  LayoutGrid,
  CalendarDays,
} from 'lucide-react';
import Link from 'next/link';

import AuthGuard from '@/components/auth/auth-guard';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/context/auth-context';

const features = [
  {
    title: 'AI Notes Generator',
    description: 'Generate comprehensive notes on any topic.',
    icon: <Book className="h-8 w-8" />,
    href: '/ai-notes-generator',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Chapter Summary',
    description: 'Summarize long texts and paragraphs.',
    icon: <ClipboardList className="h-8 w-8" />,
    href: '/chapter-summary',
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Practice Questions',
    description: 'Create practice questions for any chapter.',
    icon: <FileQuestion className="h-8 w-8" />,
    href: '/practice-questions',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    title: 'AI Answer Checker',
    description: 'Get your answers checked by AI.',
    icon: <GraduationCap className="h-8 w-8" />,
    href: '/ai-answer-checker',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Daily Study Schedule',
    description: 'Let AI create a personalized study plan for you.',
    icon: <CalendarDays className="h-8 w-8" />,
    href: '/study-schedule',
    color: 'bg-red-100 text-red-600',
  },
  {
    title: 'Saved Notes / History',
    description: 'View your saved notes and history.',
    icon: <History className="h-8 w-8" />,
    href: '/history',
    color: 'bg-indigo-100 text-indigo-600',
  },
];

export default function Home() {
  const { user } = useAuth();
  return (
    <AuthGuard>
      <div className="flex min-h-screen flex-col bg-background">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold text-primary font-headline">
              EduAI
            </h1>
          </div>
          <Button variant="outline" onClick={() => {}}>
            Sign Out
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">
              Welcome, {user?.email?.split('@')[0] || 'Student'}!
            </h1>
            <p className="text-muted-foreground">
              What would you like to do today?
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.title}>
                <Card className="flex h-full flex-col justify-between transition-transform hover:scale-105 hover:shadow-lg">
                  <CardHeader>
                    <div
                      className={`mb-4 flex h-16 w-16 items-center justify-center rounded-lg ${feature.color}`}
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
        </main>
      </div>
    </AuthGuard>
  );
}
