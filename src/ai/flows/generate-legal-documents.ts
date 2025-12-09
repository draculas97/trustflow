'use server';

/**
 * @fileOverview Generates legal documents (privacy policy, terms of service, cookie policy) based on the app's structure and use case.
 *
 * - generateLegalDocuments - A function that generates legal documents.
 * - GenerateLegalDocumentsInput - The input type for the generateLegalDocuments function.
 * - GenerateLegalDocumentsOutput - The return type for the generateLegalDocuments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLegalDocumentsInputSchema = z.object({
  appDescription: z
    .string()
    .describe('A detailed description of the application, its purpose, and functionality.'),
  appType: z
    .string()
    .describe(
      'The type of application (e.g., e-commerce, banking, healthcare, SaaS, etc.).'
    ),
  country: z
    .string()
    .describe(
      'The country for which the legal documents are being generated (e.g., India, USA, etc.). This is to ensure legal compliance.'
    ),
});
export type GenerateLegalDocumentsInput = z.infer<
  typeof GenerateLegalDocumentsInputSchema
>;

const GenerateLegalDocumentsOutputSchema = z.object({
  privacyPolicy: z.string().describe('The generated privacy policy.'),
  termsOfService: z.string().describe('The generated terms of service.'),
  cookiePolicy: z.string().describe('The generated cookie policy.'),
});
export type GenerateLegalDocumentsOutput = z.infer<
  typeof GenerateLegalDocumentsOutputSchema
>;

export async function generateLegalDocuments(
  input: GenerateLegalDocumentsInput
): Promise<GenerateLegalDocumentsOutput> {
  return generateLegalDocumentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLegalDocumentsPrompt',
  input: {schema: GenerateLegalDocumentsInputSchema},
  output: {schema: GenerateLegalDocumentsOutputSchema},
  prompt: `You are an AI legal assistant specializing in generating legal documents for software applications.

  Based on the description of the application, its type, and the country it operates in, generate a privacy policy, terms of service, and cookie policy.

  Application Description: {{{appDescription}}}
  Application Type: {{{appType}}}
  Country: {{{country}}}

  Ensure that the generated documents are compliant with the relevant laws and regulations of the specified country.

  Privacy Policy:
  Terms of Service:
  Cookie Policy:`,
});

const generateLegalDocumentsFlow = ai.defineFlow(
  {
    name: 'generateLegalDocumentsFlow',
    inputSchema: GenerateLegalDocumentsInputSchema,
    outputSchema: GenerateLegalDocumentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
