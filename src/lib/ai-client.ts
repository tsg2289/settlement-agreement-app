/**
 * Secure AI Client
 * Handles all AI interactions with data anonymization
 * NEVER exposes API keys to browser
 */

import OpenAI from 'openai';
import { anonymizer } from './anonymize';

// Server-side only - API key never exposed to browser
if (typeof window !== 'undefined') {
  throw new Error('AI client can only be used server-side');
}

// Only initialize OpenAI if API key is set
let openai: OpenAI | null = null;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY, // Server-only env var
  });
} else {
  console.warn('⚠️  OPENAI_API_KEY not set. AI features will be disabled.');
}

export interface DraftRequest {
  template: string;
  context: Record<string, any>;
  instructions?: string;
}

export async function generateAgreementDraft(
  request: DraftRequest
): Promise<string> {
  if (!openai) {
    throw new Error('OpenAI API key not configured. Please set OPENAI_API_KEY in your environment variables.');
  }

  // Step 1: Anonymize all input data
  const { anonymized: anonymizedContext, mapping } = anonymizer.anonymizeObject(
    request.context
  );
  const { anonymized: anonymizedTemplate } = anonymizer.anonymize(
    request.template
  );

  // Step 2: Send anonymized data to AI
  const prompt = `
You are a legal AI assistant helping draft a settlement agreement.

Template Structure:
${anonymizedTemplate}

Context (anonymized):
${JSON.stringify(anonymizedContext, null, 2)}

Instructions: ${request.instructions || 'Draft a professional settlement agreement based on the template and context provided.'}

Generate a complete settlement agreement document. Maintain the structure and legal language of the template while incorporating the context provided.
`;

  try {
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o', // Latest model
      messages: [
        {
          role: 'system',
          content:
            'You are a professional legal assistant specializing in settlement agreements. Generate clear, legally sound documents.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    let draft = completion.choices[0]?.message?.content || '';

    // Step 3: De-anonymize the response
    draft = anonymizer.deanonymize(draft, mapping);

    return draft;
  } catch (error) {
    console.error('AI generation error:', error);
    throw new Error('Failed to generate agreement draft');
  }
}

