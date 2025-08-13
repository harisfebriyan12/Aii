import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI({
      // The API key will be read from the environment.
    }),
  ],
  model: 'googleai/gemini-2.0-flash',
});
