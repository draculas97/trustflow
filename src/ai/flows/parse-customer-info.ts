'use server';
/**
 * @fileOverview An AI flow to parse unstructured customer information into a structured format.
 *
 * - parseCustomerInfo - A function that handles parsing customer data.
 * - ParseCustomerInfoInput - The input type for the parseCustomerInfo function (a string of unstructured data).
 * - ParseCustomerInfoOutput - The structured return type for the parseCustomerInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ParseCustomerInfoInputSchema = z.string().describe('A block of unstructured text containing customer information.');
export type ParseCustomerInfoInput = z.infer<typeof ParseCustomerInfoInputSchema>;

const ParseCustomerInfoOutputSchema = z.object({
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
export type ParseCustomerInfoOutput = z.infer<typeof ParseCustomerInfoOutputSchema>;

export async function parseCustomerInfo(input: ParseCustomerInfoInput): Promise<ParseCustomerInfoOutput> {
  return parseCustomerInfoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'parseCustomerInfoPrompt',
  input: {schema: ParseCustomerInfoInputSchema},
  output: {schema: ParseCustomerInfoOutputSchema},
  prompt: `You are an expert data entry specialist. Your task is to parse the following unstructured text and extract structured customer information from it. Identify all relevant fields and return them in a JSON object. If a piece of information is not present, omit the field.

Input Text:
"{{{input}}}"

Extract the information and format it according to the provided JSON schema. Pay close attention to separating full names into first and last names, and correctly identifying address components.`,
});

const parseCustomerInfoFlow = ai.defineFlow(
  {
    name: 'parseCustomerInfoFlow',
    inputSchema: ParseCustomerInfoInputSchema,
    outputSchema: ParseCustomerInfoOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
