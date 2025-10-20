'use server';
/**
 * @fileOverview AI-powered content retrieval based on user-selected AI skills.
 *
 * This file exports functions and types for curating and retrieving specific learnings related to selected AI skills.
 *
 * - `getSkillBasedContent` - Retrieves AI-curated content based on the provided skills.
 * - `SkillBasedContentInput` - The input type for the `getSkillBasedContent` function.
 * - `SkillBasedContentOutput` - The output type for the `getSkillBasedContent` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillBasedContentInputSchema = z.object({
  selectedSkills: z.array(z.string()).describe('An array of AI skills selected by the user.'),
});
export type SkillBasedContentInput = z.infer<typeof SkillBasedContentInputSchema>;

const SkillBasedContentOutputSchema = z.object({
  curatedContent: z.string().describe('AI-curated content based on the selected skills.'),
});
export type SkillBasedContentOutput = z.infer<typeof SkillBasedContentOutputSchema>;

export async function getSkillBasedContent(input: SkillBasedContentInput): Promise<SkillBasedContentOutput> {
  return skillBasedContentRetrievalFlow(input);
}

const skillBasedContentPrompt = ai.definePrompt({
  name: 'skillBasedContentPrompt',
  input: {schema: SkillBasedContentInputSchema},
  output: {schema: SkillBasedContentOutputSchema},
  prompt: `You are an AI content curator. Based on the user's selected AI skills, provide relevant and specific learning content. Focus on delivering targeted information to enhance their understanding of those skills.\n\nSelected AI Skills: {{selectedSkills}}\n\nCurated Content:`,
});

const skillBasedContentRetrievalFlow = ai.defineFlow(
  {
    name: 'skillBasedContentRetrievalFlow',
    inputSchema: SkillBasedContentInputSchema,
    outputSchema: SkillBasedContentOutputSchema,
  },
  async input => {
    const {output} = await skillBasedContentPrompt(input);
    return output!;
  }
);
