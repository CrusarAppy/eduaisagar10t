
'use server';

/**
 * @fileOverview This file defines a keyword-based flow for generating chapter summaries.
 *
 * - generateChapterSummary - A function that generates a chapter summary based on user input.
 * - GenerateChapterSummaryInput - The input type for the generateChapterSummary function.
 * - GenerateChapterSummaryOutput - The return type for the generateChaptersummary function.
 */

import { z } from 'genkit';

const GenerateChapterSummaryInputSchema = z.object({
  chapterText: z
    .string()
    .describe('The text content of the chapter to be summarized.'),
});

export type GenerateChapterSummaryInput = z.infer<
  typeof GenerateChapterSummaryInputSchema
>;

const GenerateChapterSummaryOutputSchema = z.object({
  summary: z.string().describe('The generated summary.'),
});

export type GenerateChapterSummaryOutput = z.infer<
  typeof GenerateChapterSummaryOutputSchema
>;

export async function generateChapterSummary(
  input: GenerateChapterSummaryInput
): Promise<GenerateChapterSummaryOutput> {
    const { chapterText } = input;

    // --- STEP 1: Split into sentences ---
    const sentences = chapterText.split(". ");

    // --- STEP 2: Find important sentences ---
    const keywords = ["important", "main", "key", "major", "purpose", "defines", "definition", "effect", "cause"];
    let summary_sentences: string[] = [];

    for (const s of sentences) {
        for (const k of keywords) {
            if (s.toLowerCase().includes(k)) {
                summary_sentences.push(s);
                break;
            }
        }
    }

    // If no keyword sentence found, take first 2 sentences
    if (summary_sentences.length === 0 && sentences.length > 0) {
        summary_sentences = sentences.slice(0, 2);
    }
    
    // Remove duplicates
    summary_sentences = [...new Set(summary_sentences)];

    // --- STEP 3: Format summary ---
    const summary = summary_sentences.map(s => `- ${s.trim()}`).join("\n");

    // --- STEP 4: Final output ---
    const final_output = `📘 Chapter Summary\n\n${summary}`;

    return {
        summary: final_output,
    };
}
