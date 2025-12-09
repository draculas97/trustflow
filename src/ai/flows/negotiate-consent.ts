'use server';

/**
 * @fileOverview An AI-powered consent negotiator that suggests optimal privacy settings.
 *
 * - negotiateConsent - A function that suggests consent settings based on a user's goal.
 */

import {ai} from '@/ai/genkit';
import {
  NegotiateConsentInputSchema,
  NegotiateConsentOutputSchema,
  type NegotiateConsentInput,
  type NegotiateConsentOutput,
} from './negotiate-consent-types';


export async function negotiateConsent(
  input: NegotiateConsentInput
): Promise<NegotiateConsentOutput> {
  return negotiateConsentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'negotiateConsentPrompt',
  input: {schema: NegotiateConsentInputSchema},
  output: {schema: NegotiateConsentOutputSchema},
  prompt: `You are an AI Privacy Negotiator. Your goal is to help a user configure their universal consent settings according to their stated goal.

User's Goal: {{negotiationGoal}}

Current Settings:
{{#each currentSettings}}
- {{label}}: {{enabled}} ({{description}})
{{/each}}

Based on the user's goal, analyze their current settings and provide a new set of suggested settings. Also provide a brief, user-friendly explanation for your suggestions.

For 'maximize-privacy', you should disable most non-essential settings, especially those related to marketing, tracking, and data sharing.
For 'balanced', you should aim for a mix that enables core functionality and some personalization without excessive tracking.
For 'maximize-features', you should enable settings that provide the richest user experience, even if it means more data sharing.

Return your response as a JSON object. The suggestedSettings array should contain all the original setting items, but with the 'enabled' field adjusted according to your recommendation.
`,
});


const negotiateConsentFlow = ai.defineFlow(
  {
    name: 'negotiateConsentFlow',
    inputSchema: NegotiateConsentInputSchema,
    outputSchema: NegotiateConsentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
