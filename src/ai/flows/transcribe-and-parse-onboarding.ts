'use server';
/**
 * @fileOverview An AI flow that transcribes an audio file and parses the information to onboard a new business.
 *
 * - transcribeAndParseOnboarding - A function that handles the transcription and parsing process.
 * - TranscribeAndParseOnboardingInput - The input type for the function.
 * - TranscribeAndParseOnboardingOutput - The structured return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const TranscribeAndParseOnboardingInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio file containing onboarding information, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type TranscribeAndParseOnboardingInput = z.infer<typeof TranscribeAndParseOnboardingInputSchema>;


const TranscribeAndParseOnboardingOutputSchema = z.object({
  salutation: z.string().optional().describe('The customer\'s salutation (e.g., Mr., Mrs., Dr.).'),
  firstName: z.string().optional().describe('The customer\'s first name.'),
  lastName: z.string().optional().describe('The customer\'s last name.'),
  companyName: z.string().optional().describe('The name of the customer\'s company.'),
  email: z.string().optional().describe('The customer\'s email address.'),
  workPhone: z.string().optional().describe('The customer\'s work phone number.'),
  mobilePhone: z.string().optional().describe('The customer\'s mobile phone number.'),
  website: z.string().optional().describe('The customer\'s or company\'s website.'),
  billingAddress: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    zip: z.string().optional(),
    country: z.string().optional(),
  }).optional().describe('The customer\'s billing address.'),
  notes: z.string().optional().describe('Any additional notes or miscellaneous information.'),
});
export type TranscribeAndParseOnboardingOutput = z.infer<typeof TranscribeAndParseOnboardingOutputSchema>;


export async function transcribeAndParseOnboarding(
  input: TranscribeAndParseOnboardingInput
): Promise<TranscribeAndParseOnboardingOutput> {
  return transcribeAndParseOnboardingFlow(input);
}

const prompt = ai.definePrompt({
    name: 'transcribeAndParseOnboardingPrompt',
    input: { schema: TranscribeAndParseOnboardingInputSchema },
    output: { schema: TranscribeAndParseOnboardingOutputSchema },
    prompt: `You are an expert data entry specialist. Your task is to transcribe the following audio file and parse the unstructured text to extract structured customer information from it. Identify all relevant fields and return them in a JSON object. If a piece of information is not present, omit the field.

Audio Input:
{{media url=audioDataUri}}

Extract the information and format it according to the provided JSON schema. Pay close attention to separating full names into first and last names, and correctly identifying address components.`
});


const transcribeAndParseOnboardingFlow = ai.defineFlow(
  {
    name: 'transcribeAndParseOnboardingFlow',
    inputSchema: TranscribeAndParseOnboardingInputSchema,
    outputSchema: TranscribeAndParseOnboardingOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
        throw new Error("AI processing failed to return structured data.");
    }
    return output;
  }
);
