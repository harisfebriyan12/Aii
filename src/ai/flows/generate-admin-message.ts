'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating admin messages using Gemini.
 *
 * - generateAdminMessage - A function that generates admin messages.
 * - GenerateAdminMessageInput - The input type for the generateAdminMessage function.
 * - GenerateAdminMessageOutput - The return type for the generateAdminMessage function.
 */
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
  const prompt = `Anda adalah asisten yang membuat pesan admin dalam Bahasa Indonesia.

  Berdasarkan topik dan konteks yang diberikan, buat pesan yang jelas dan ringkas untuk pengguna.

  Topik: ${input.topic}
  Konteks: ${input.context}
  Pesan:
  `;

  const { output } = await ai.generate({
    prompt: prompt,
    output: {
        schema: GenerateAdminMessageOutputSchema,
    }
  });
  return output!;
}
