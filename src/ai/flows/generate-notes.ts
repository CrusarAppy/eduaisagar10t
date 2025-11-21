'use server';
/**
 * @fileOverview A template-based flow for generating study notes.
 *
 * - generateNotes - A function that generates notes for a given subject and chapter.
 * - getGenerateNotesInputSchema - A function that returns the Zod schema for the input.
 * - getGenerateNotesOutputSchema - A function that returns the Zod schema for the output.
 * - GenerateNotesInput - The input type for the generateNotes function.
 * - GenerateNotesOutput - The return type for the generateNotes function.
 */

import { z } from 'genkit';

export async function getGenerateNotesInputSchema() {
  return z.object({
    subject: z.string().describe('The subject of the notes.'),
    chapter: z.string().describe('The chapter for which to generate notes.'),
  });
}
export const GenerateNotesInputSchema = await getGenerateNotesInputSchema();
export type GenerateNotesInput = z.infer<typeof GenerateNotesInputSchema>;

export async function getGenerateNotesOutputSchema() {
  return z.object({
    shortNotes: z.string().describe('Concise notes for quick revision, formatted as Markdown.'),
    longNotes: z.string().describe('Detailed, comprehensive notes, formatted as Markdown.'),
    definitions: z
      .array(z.object({ term: z.string(), definition: z.string() }))
      .describe('A list of key terms and their definitions.'),
    formulas: z
      .array(z.object({ formula: z.string(), explanation: z.string() }))
      .describe('A list of important formulas and their explanations (if applicable).'),
    examples: z
      .array(z.object({ example: z.string(), explanation: z.string() }))
      .describe('Illustrative examples to clarify concepts.'),
    seePoints: z
      .array(z.string())
      .describe('Important points specifically for the SEE exam.'),
  });
}
export const GenerateNotesOutputSchema = await getGenerateNotesOutputSchema();
export type GenerateNotesOutput = z.infer<typeof GenerateNotesOutputSchema>;

export async function generateNotes(
  input: GenerateNotesInput
): Promise<GenerateNotesOutput> {
    const { subject: rawSubject, chapter: rawChapter } = input;
    const subject = rawSubject.toLowerCase();
    const chapter = rawChapter.charAt(0).toUpperCase() + rawChapter.slice(1);

    let shortNotes = '';
    let longNotes = '';
    let definitions: { term: string; definition: string }[] = [];
    let formulas: { formula: string; explanation: string }[] = [];
    let examples: { example: string; explanation: string }[] = [];
    let seePoints: string[] = [];

    if (["science", "physics", "chemistry", "biology"].includes(subject)) {
        shortNotes = `${chapter} is an important chapter in ${subject}. It explains the basic concepts related to ${chapter}.`;
        longNotes = `This chapter helps us understand how ${chapter} works in the real world. It covers definitions, examples, formulas, and applications. 
Students must focus on understanding the core ideas because they often appear in exams.`;
        seePoints = [
            `${chapter} is a fundamental concept in ${subject}.`,
            'It explains important principles used in daily life.',
            'Helps in solving numerical and conceptual questions.',
            'Must prepare diagrams and examples for exams.',
        ];
        examples = [
            {
                example: `Example of ${chapter}`,
                explanation: `A simple example of ${chapter} is used regularly in daily life and experiments.`
            }
        ];
        formulas = [
            {
                formula: 'Formula (If applicable)',
                explanation: 'If the chapter includes formulas, revision is important. Learn formula, units, and SI values.',
            }
        ];
        definitions = [
            {
                term: `${chapter}`,
                definition: `A core concept in ${subject}.`
            }
        ];

    } else if (["math", "mathematics"].includes(subject)) {
        shortNotes = `${chapter} is a chapter that includes formulas and numerical problems.`;
        longNotes = `This chapter teaches the rules, formulas, properties, and methods required to solve problems. You must practice at least 10–15 numerical questions daily.`;
        formulas = [
            { formula: 'Area formulas', explanation: 'Formulas to calculate area.' },
            { formula: 'Perimeter formulas', explanation: 'Formulas to calculate perimeter.' },
            { formula: 'Algebra rules', explanation: 'Basic rules of algebra.' },
            { formula: 'Equation solving methods', explanation: 'Methods for solving equations.' },
            { formula: 'Identities (if chapter related)', explanation: 'Important mathematical identities.' },
        ];
        seePoints = [
            'Remember the formula',
            'Understand the steps',
            'Practice similar types of problems',
            'Check units in answers',
        ];
        examples = [
            {
                example: `Sample question for ${chapter}`,
                explanation: `A sample question based on ${chapter} can be solved using the above rules.`
            }
        ];
        definitions = [
             {
                term: `${chapter}`,
                definition: `A core concept in ${subject}.`
            }
        ];

    } else if (["computer", "ict", "cs", "computer science"].includes(subject)) {
        shortNotes = `${chapter} is a basic concept in computer science that explains how computers work or how programs function.`;
        longNotes = `This topic covers definitions, working principles, advantages, disadvantages, and real-life uses. 
Important for SEE exam because it forms the foundation of digital technology.`;
        seePoints = [
            'Helps in understanding basic digital logic',
            'Important for practical and theory exams',
            'Often asked in short + long questions',
        ];
        examples = [
            {
                example: `Example of ${chapter}`,
                explanation: 'An example related to ${chapter} includes daily use of computer devices and software.'
            }
        ];
         definitions = [
             {
                term: `${chapter}`,
                definition: `A core concept in ${subject}.`
            }
        ];
        formulas = [];
    } else {
        shortNotes = `This chapter introduces important concepts in ${subject}.`;
        longNotes = `It covers definitions, examples, and explanations needed for school-level exams.`;
        seePoints = [
            'Learn the main definitions',
            'Understand the examples',
            'Practice questions',
        ];
        examples = [];
        formulas = [];
        definitions = [];
    }

  return {
    shortNotes: `📘 **Notes for ${subject} – ${chapter}**\n\n${shortNotes}\n\n✨ **These notes are auto-generated by EduGPT.**`,
    longNotes: `📘 **Notes for ${subject} – ${chapter}**\n\n${longNotes}\n\n✨ **These notes are auto-generated by EduGPT.**`,
    definitions,
    formulas,
    examples,
    seePoints,
  };
}
