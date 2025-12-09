/**
 * @fileOverview Types and schemas for the AI-powered consent negotiator.
 *
 * - NegotiateConsentInputSchema - The Zod schema for the input.
 * - NegotiateConsentInput - The TypeScript type for the input.
 * - NegotiateConsentOutputSchema - The Zod schema for the output.
 * - NegotiateConsentOutput - The TypeScript type for the output.
 */

import {z} from 'genkit';

const ConsentSettingSchema = z.object({
  id: z.string(),
  label: z.string(),
  description: z.string(),
  enabled: z.boolean(),
});

export const NegotiateConsentInputSchema = z.object({
  currentSettings: z.array(ConsentSettingSchema).describe('The user\'s current consent settings.'),
  negotiationGoal: z.enum(['maximize-privacy', 'balanced', 'maximize-features']).describe('The user\'s desired outcome for the negotiation.'),
});
export type NegotiateConsentInput = z.infer<typeof NegotiateConsentInputSchema>;

export const NegotiateConsentOutputSchema = z.object({
  suggestedSettings: z.array(ConsentSettingSchema).describe('The AI-suggested consent settings.'),
  explanation: z.string().describe('An explanation of why these settings were suggested.'),
});
export type NegotiateConsentOutput = z.infer<typeof NegotiateConsentOutputSchema>;
