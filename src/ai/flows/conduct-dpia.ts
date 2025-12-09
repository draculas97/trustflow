
'use server';

/**
 * @fileOverview Conducts a Data Protection Impact Assessment (DPIA) using AI.
 *
 * - conductDpia - A function that generates a DPIA report.
 * - ConductDpiaInput - The input type for the conductDpia function.
 * - ConductDpiaOutput - The return type for the conductDpia function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConductDpiaInputSchema = z.object({
  projectName: z
    .string()
    .describe('The name of the project or feature being assessed.'),
  projectDescription: z
    .string()
    .describe(
      'A detailed description of the project, its purpose, and functionality.'
    ),
  dataCategories: z
    .string()
    .describe(
      'A comma-separated list of the categories of personal data being collected (e.g., Name, Email, IP Address, Health Data).'
    ),
});
export type ConductDpiaInput = z.infer<typeof ConductDpiaInputSchema>;

const ConductDpiaOutputSchema = z.object({
  identifiedRisks: z
    .array(z.string())
    .describe('A list of potential data protection risks identified for this project.'),
  mitigationSuggestions: z
    .array(z.string())
    .describe('A list of suggested actions to mitigate the identified risks.'),
  overallAssessment: z
    .string()
    .describe('A summary assessment of the project, concluding whether the risks are manageable.'),
});
export type ConductDpiaOutput = z.infer<typeof ConductDpiaOutputSchema>;

export async function conductDpia(
  input: ConductDpiaInput
): Promise<ConductDpiaOutput> {
  return conductDpiaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'conductDpiaPrompt',
  input: {schema: ConductDpiaInputSchema},
  output: {schema: ConductDpiaOutputSchema},
  prompt: `You are an expert Data Protection Officer (DPO) conducting a Data Protection Impact Assessment (DPIA) based on GDPR principles.

  Analyze the following project information and generate a DPIA report.

  Project Name: {{{projectName}}}
  Project Description: {{{projectDescription}}}
  Data Categories Collected: {{{dataCategories}}}

  Based on this information:
  1.  Identify a list of potential data protection risks. Be specific. Consider risks like re-identification, unauthorized access, data leakage, function creep, and lack of transparency.
  2.  Suggest a list of concrete mitigation measures for each identified risk. Suggestions should be practical (e.g., "Implement role-based access control," "Anonymize data before analysis," "Provide granular consent options").
  3.  Provide a brief overall assessment of whether the project can proceed, assuming the mitigations are implemented.

  Return the report as a JSON object.`,
});

const conductDpiaFlow = ai.defineFlow(
  {
    name: 'conductDpiaFlow',
    inputSchema: ConductDpiaInputSchema,
    outputSchema: ConductDpiaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
