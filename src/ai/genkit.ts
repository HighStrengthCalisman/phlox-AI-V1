import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import * as next from '@genkit-ai/next';

export const ai = genkit({
  plugins: [googleAI(), next.plugin()],
  model: 'googleai/gemini-2.5-flash',
});
