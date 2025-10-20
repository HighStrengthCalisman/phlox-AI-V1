// src/ai/flows/personalized-learning-path-suggestions.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting personalized learning paths based on selected AI skills.
 *
 * - personalizedLearningPathSuggestions - A function that takes selected AI skills as input and returns learning path suggestions.
 * - PersonalizedLearningPathSuggestionsInput - The input type for the personalizedLearningPathSuggestions function.
 * - PersonalizedLearningPathSuggestionsOutput - The output type for the personalizedLearningPathSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathSuggestionsInputSchema = z.object({
  selectedSkills: z
    .array(z.string())
    .describe('An array of AI skills selected by the user.'),
});
export type PersonalizedLearningPathSuggestionsInput = z.infer<
  typeof PersonalizedLearningPathSuggestionsInputSchema
>;

const PersonalizedLearningPathSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of personalized learning path suggestions.'),
});
export type PersonalizedLearningPathSuggestionsOutput = z.infer<
  typeof PersonalizedLearningPathSuggestionsOutputSchema
>;

export async function personalizedLearningPathSuggestions(
  input: PersonalizedLearningPathSuggestionsInput
): Promise<PersonalizedLearningPathSuggestionsOutput> {
  return personalizedLearningPathSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathSuggestionsPrompt',
  input: {schema: PersonalizedLearningPathSuggestionsInputSchema},
  output: {schema: PersonalizedLearningPathSuggestionsOutputSchema},
  prompt: `You are an AI learning path expert. Based on the user's selected AI skills: {{selectedSkills}},
  suggest personalized learning paths to help them learn those skills. Return the suggestions as a numbered list.
  Do not provide any intro or outro text. Just the list itself.
  Each learning path suggestion should be no more than 20 words.
  Example output:
  1. Introduction to Machine Learning
  2. Deep Learning Specialization
  3. Natural Language Processing with Python
  `,
});

const personalizedLearningPathSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathSuggestionsFlow',
    inputSchema: PersonalizedLearningPathSuggestionsInputSchema,
    outputSchema: PersonalizedLearningPathSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
