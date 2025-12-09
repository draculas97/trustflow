'use server';
/**
 * @fileOverview An AI flow to generate a user avatar image based on a text prompt.
 *
 * - generateAvatar - A function that handles avatar generation.
 * - GenerateAvatarInput - The input type for the generateAvatar function (a string prompt).
 * - GenerateAvatarOutput - The return type for the generateAvatar function (an object with the image URL).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAvatarInputSchema = z.string().describe('A text prompt describing the desired avatar.');
export type GenerateAvatarInput = z.infer<typeof GenerateAvatarInputSchema>;

const GenerateAvatarOutputSchema = z.object({
  url: z.string().url().describe('The URL of the generated avatar image, as a data URI.'),
});
export type GenerateAvatarOutput = z.infer<typeof GenerateAvatarOutputSchema>;

export async function generateAvatar(input: GenerateAvatarInput): Promise<GenerateAvatarOutput> {
  return generateAvatarFlow(input);
}

const generateAvatarFlow = ai.defineFlow(
  {
    name: 'generateAvatarFlow',
    inputSchema: GenerateAvatarInputSchema,
    outputSchema: GenerateAvatarOutputSchema,
  },
  async (prompt) => {
    const {media} = await ai.generate({
      // IMPORTANT: This specific model is required for image generation.
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: `Generate a square avatar based on the following description: "${prompt}"`,
      config: {
        // IMPORTANT: Both TEXT and IMAGE modalities are required.
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });
    
    if (!media) {
        throw new Error("Image generation failed to return media.");
    }

    return { url: media.url };
  }
);
