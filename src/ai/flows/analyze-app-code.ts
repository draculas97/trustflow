'use server';

/**
 * @fileOverview AI-powered code analyzer to identify data fields requiring consent and generate consent pop-ups.
 *
 * - analyzeAppCode - A function that analyzes app code and identifies data fields requiring consent.
 * - AnalyzeAppCodeInput - The input type for the analyzeAppCode function.
 * - AnalyzeAppCodeOutput - The return type for the analyzeAppCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeAppCodeInputSchema = z.object({
  codebase: z
    .string()
    .describe('The codebase of the app to analyze.  This can be the raw code, or a URL to a Git repository.'),
  businessType: z
    .string()
    .describe(
      'The type of business the app belongs to (e.g., e-commerce, banking, healthcare).'
    ),
});
export type AnalyzeAppCodeInput = z.infer<typeof AnalyzeAppCodeInputSchema>;

const AnalyzeAppCodeOutputSchema = z.object({
  dataFieldsRequiringConsent: z
    .array(z.string())
    .describe(
      'A list of data fields identified in the codebase that require user consent.'
    ),
  consentPopUpCode: z
    .string()
    .describe(
      'The code for a consent pop-up that can be embedded in the app, dynamically generated based on the identified data fields.'
    ),
  legalPolicies: z.string().describe('The relevant legal policies for the app.'),
});

export type AnalyzeAppCodeOutput = z.infer<typeof AnalyzeAppCodeOutputSchema>;

export async function analyzeAppCode(
  input: AnalyzeAppCodeInput
): Promise<AnalyzeAppCodeOutput> {
  return analyzeAppCodeFlow(input);
}

const analyzeAppCodePrompt = ai.definePrompt({
  name: 'analyzeAppCodePrompt',
  input: {schema: AnalyzeAppCodeInputSchema},
  output: {schema: AnalyzeAppCodeOutputSchema},
  prompt: `You are an AI-powered code analyzer that helps businesses comply with data privacy regulations like DPDP. Given an app's codebase and business type, you identify data fields that require user consent and generate the code for a consent pop-up. Also you generate the relevant legal policies that apply to the app.

Analyze the following codebase:

{{codebase}}

Considering the business type: {{businessType}},

Identify data fields requiring consent, generate the consent pop-up code, and list the relevant legal policies. Return your answer as a JSON object.

Make sure that the \"consentPopUpCode\" field is appropriate for web.

{
  \"dataFieldsRequiringConsent\": [
    // List data fields here
  ],
  \"consentPopUpCode\": \"<!DOCTYPE html>\n<html>\n<head>\n<title>Consent Pop-up</title>\n</head>\n<body>\n  <!-- Pop-up content here -->\n</body>\n</html>\",
  \"legalPolicies\": \"List legal policies here\"
}
`,
});

const analyzeAppCodeFlow = ai.defineFlow(
  {
    name: 'analyzeAppCodeFlow',
    inputSchema: AnalyzeAppCodeInputSchema,
    outputSchema: AnalyzeAppCodeOutputSchema,
  },
  async input => {
    const {output} = await analyzeAppCodePrompt(input);
    return output!;
  }
);
