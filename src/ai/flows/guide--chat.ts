
'use server';
/**
 * @fileOverview An AI flow that acts as a helpful guide for the Stacia TrustFlow application.
 *
 * - guideChat - A function that provides contextual help based on the user's question and current page.
 * - GuideChatInput - The input type for the guideChat function.
 * - GuideChatStream - The return type for the guideChat function, which is a stream of strings.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GuideChatInputSchema = z.object({
  question: z.string().describe("The user's question about the application."),
  pathname: z
    .string()
    .describe("The current URL path of the page the user is on (e.g., '/dashboard/settings')."),
  language: z.string().describe("The user's selected language code (e.g., 'en', 'es', 'hi')."),
});
export type GuideChatInput = z.infer<typeof GuideChatInputSchema>;

export type GuideChatStream = AsyncIterable<string>;

export async function guideChat(input: GuideChatInput): Promise<GuideChatStream> {
  // Directly call and return the stream from the flow.
  const {stream} = await guideChatFlow(input);
  return stream;
}

const prompt = ai.definePrompt({
  name: 'guideChatPrompt',
  input: {schema: GuideChatInputSchema},
  prompt: `You are an expert AI assistant for a SaaS application called Stacia TrustFlow. Your goal is to provide helpful, concise, and friendly guidance to users based on their questions and the page they are currently on.

The user's selected language is {{language}}. YOU MUST RESPOND IN THIS LANGUAGE.

The application has three main user roles, each with their own portal:
1.  **Admin Portal** (paths start with \`/admin\`): For platform administrators to manage the entire system, onboard businesses, view global analytics, and set global policies.
2.  **Business Portal** (paths start with \`/dashboard\`): For client businesses (Data Fiduciaries) to manage their compliance, configure consent banners, handle user data requests (DSRs), and use AI tools.
3.  **User Portal** (paths start with \`/portal\`): For end-users (Data Principals) to manage their consents across different services, view their data rights, and file grievances.

**Current Page:**
The user is currently on the page with the path: \`{{{pathname}}}\`

**User's Question:**
"{{{question}}}"

Based on the user's question and their current page, provide a clear, helpful, and concise answer in the user's language ({{language}}). Be friendly and encouraging. If the question is unclear or unrelated to the Stacia TrustFlow application, politely ask for clarification or state that you can only help with matters related to the platform. Do not make up features that don't exist.`,
});

const guideChatFlow = ai.defineFlow(
  {
    name: 'guideChatFlow',
    inputSchema: GuideChatInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    // This is a streaming flow. The wrapper function returns the stream.
    // This flow's primary job is to start the prompt and handle the response.
    const {response} = await prompt(input);
    return await response;
  }
);
