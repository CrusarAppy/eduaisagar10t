'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';

export default function StudySchedulePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">AI Study Schedule Planner</h1>
        <p className="text-muted-foreground">
          Let AI create a personalized study plan for you.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
          <CardDescription>
            This feature is under construction. Soon, you'll be able to generate a personalized study schedule.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg">
                <Calendar className="h-16 w-16 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">The AI planner will generate your schedule here.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
