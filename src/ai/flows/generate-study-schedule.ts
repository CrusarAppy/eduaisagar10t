'use server';

/**
 * @fileOverview A flow to generate a daily study schedule for a student.
 *
 * - generateStudySchedule - A function that generates a study schedule.
 * - GenerateStudyScheduleInput - The input type for the generateStudySchedule function.
 * - GenerateStudyScheduleOutput - The return type for the generateStudySchedule function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateStudyScheduleInputSchema = z.object({
  subjects: z.array(z.string()).describe('The list of subjects the student needs to study.'),
  hoursPerDay: z.number().describe('The number of hours the student can study per day.'),
  goal: z.string().describe('The student\'s primary goal (e.g., "prepare for final exams", "improve grades", "complete homework").'),
});

export type GenerateStudyScheduleInput = z.infer<
  typeof GenerateStudyScheduleInputSchema
>;

const DailyScheduleSchema = z.object({
    time: z.string().describe('The time slot for the study session (e.g., "9:00 AM - 10:00 AM").'),
    subject: z.string().describe('The subject to study during this time slot.'),
    task: z.string().describe('The specific task to complete (e.g., "Read Chapter 3", "Solve 10 problems", "Revise notes").'),
});

const GenerateStudyScheduleOutputSchema = z.object({
    schedule: z.array(DailyScheduleSchema).describe('A list of study sessions for one day.'),
    tips: z.array(z.string()).describe('A list of general study tips to help the student.'),
});

export type GenerateStudyScheduleOutput = z.infer<
  typeof GenerateStudyScheduleOutputSchema
>;

export async function generateStudySchedule(
  input: GenerateStudyScheduleInput
): Promise<GenerateStudyScheduleOutput> {
  return generateStudyScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudySchedulePrompt',
  input: { schema: GenerateStudyScheduleInputSchema },
  output: { schema: GenerateStudyScheduleOutputSchema },
  prompt: `You are an expert academic advisor for students in Class 9 and 10. Your task is to create a realistic and effective one-day study schedule based on the student's subjects, available time, and goals.

Student's Subjects: {{subjects}}
Available Study Hours Per Day: {{hoursPerDay}}
Primary Goal: "{{goal}}"

Please generate a daily study schedule that includes:
1.  **Time Slots:** Break down the total study hours into focused sessions (e.g., 45-60 minutes each).
2.  **Subject Allocation:** Assign a subject to each time slot, ensuring a balanced distribution.
3.  **Specific Tasks:** For each session, suggest a concrete task to accomplish.
4.  **Breaks:** Include short breaks between study sessions.
5.  **Study Tips:** Provide a few general, encouraging tips for effective studying.

The schedule should be practical and help the student achieve their goal. Make the tasks clear and actionable.
  `,
});

const generateStudyScheduleFlow = ai.defineFlow(
  {
    name: 'generateStudyScheduleFlow',
    inputSchema: GenerateStudyScheduleInputSchema,
    outputSchema: GenerateStudyScheduleOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
