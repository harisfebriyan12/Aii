'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating admin messages using Gemini.
 *
 * - generateAdminMessage - A function that generates admin messages.
 * - GenerateAdminMessageInput - The input type for the generateAdminMessage function.
 * - GenerateAdminMessageOutput - The return type for the generateAdminMessage function.
 */
import 'dotenv/config';
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAdminMessageInputSchema = z.object({
  topic: z.string().describe('The topic of the admin message.'),
  context: z.string().describe('Additional context or details for the message.'),
});
export type GenerateAdminMessageInput = z.infer<typeof GenerateAdminMessageInputSchema>;

const GenerateAdminMessageOutputSchema = z.object({
  message: z.string().describe('The generated admin message.'),
});
export type GenerateAdminMessageOutput = z.infer<typeof GenerateAdminMessageOutputSchema>;

export async function generateAdminMessage(input: GenerateAdminMessageInput): Promise<GenerateAdminMessageOutput> {
  return generateAdminMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdminMessagePrompt',
  input: {schema: GenerateAdminMessageInputSchema},
  output: {schema: GenerateAdminMessageOutputSchema},
  prompt: `You are an assistant that crafts admin messages.

  Based on the topic and context provided, generate a clear and concise message for the users.

  Topic: {{{topic}}}
  Context: {{{context}}}
  Message:
  `,
});

const generateAdminMessageFlow = ai.defineFlow(
  {
    name: 'generateAdminMessageFlow',
    inputSchema: GenerateAdminMessageInputSchema,
    outputSchema: GenerateAdminMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
