'use server';

import { generateResponse } from '@/ai/flows/generate-response';

export async function getAiResponse(prompt: string) {
  try {
    const response = await generateResponse(prompt);
    return { success: true, response };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Gagal mendapatkan respons dari AI.' };
  }
}
