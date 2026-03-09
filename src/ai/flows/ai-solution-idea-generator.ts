'use server';
/**
 * @fileOverview A Genkit flow for generating AI solution ideas based on user-provided industry or problem statements.
 *
 * - generateAISolutionIdeas - A function that handles the AI solution idea generation process.
 * - AISolutionIdeaGeneratorInput - The input type for the generateAISolutionIdeas function.
 * - AISolutionIdeaGeneratorOutput - The return type for the generateAISolutionIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISolutionIdeaGeneratorInputSchema = z.object({
  industry: z
    .string()
    .optional()
    .describe('The industry the user is operating in (e.g., Healthcare, Retail, Finance).'),
  problemStatement: z
    .string()
    .optional()
    .describe('A description of the problem the user is facing.'),
});
export type AISolutionIdeaGeneratorInput = z.infer<
  typeof AISolutionIdeaGeneratorInputSchema
>;

const AISolutionIdeaGeneratorOutputSchema = z.object({
  solutionIdeas: z
    .array(
      z.object({
        title: z.string().describe('A concise title for the AI solution idea.'),
        description: z
          .string()
          .describe('A brief explanation of how the AI solution works.'),
        aiTechnologies: z
          .array(z.string())
          .describe('A list of AI technologies relevant to this solution (e.g., Machine Learning, NLP, Computer Vision).'),
        potentialBenefits: z
          .array(z.string())
          .describe('A list of potential benefits for implementing this solution.'),
      })
    )
    .describe('A list of generated AI solution ideas.'),
});
export type AISolutionIdeaGeneratorOutput = z.infer<
  typeof AISolutionIdeaGeneratorOutputSchema
>;

export async function generateAISolutionIdeas(
  input: AISolutionIdeaGeneratorInput
): Promise<AISolutionIdeaGeneratorOutput> {
  return aiSolutionIdeaGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSolutionIdeaPrompt',
  input: {schema: AISolutionIdeaGeneratorInputSchema},
  output: {schema: AISolutionIdeaGeneratorOutputSchema},
  prompt: `You are an expert solutions consultant for Aman Solutions. Your goal is to help potential clients understand how AI can benefit their business by suggesting relevant and innovative AI solution ideas sourced from leading AI providers.

Generate 3-5 distinct AI solution ideas based on the provided industry and/or problem statement. For each idea, provide a concise title, a brief description, relevant AI technologies, and potential benefits.

Focus on practical, actionable solutions that can significantly impact a business.

Here is the information provided by the user:

{{#if industry}}
Industry: {{{industry}}}
{{/if}}

{{#if problemStatement}}
Problem: {{{problemStatement}}}
{{/if}}

If only one of 'industry' or 'problemStatement' is provided, infer the missing context to generate relevant ideas. If both are missing, generate general AI solution ideas applicable across various sectors.`,
});

const aiSolutionIdeaGeneratorFlow = ai.defineFlow(
  {
    name: 'aiSolutionIdeaGeneratorFlow',
    inputSchema: AISolutionIdeaGeneratorInputSchema,
    outputSchema: AISolutionIdeaGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate AI solution ideas.');
    }
    return output;
  }
);
