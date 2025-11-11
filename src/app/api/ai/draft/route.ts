import { NextRequest, NextResponse } from 'next/server';
import { generateAgreementDraft } from '@/lib/ai-client';
import { prisma } from '@/lib/db';
import { z } from 'zod';

const DraftRequestSchema = z.object({
  template: z.string().min(1),
  context: z.record(z.any()),
  agreementId: z.string().optional(),
  userId: z.string().optional(),
  instructions: z.string().optional(),
});

/**
 * POST /api/ai/draft
 * Server-side only endpoint for AI draft generation
 * All data is anonymized before sending to AI
 */
export async function POST(request: NextRequest) {
  try {
    // Verify this is a server-side request
    if (typeof window !== 'undefined') {
      return NextResponse.json(
        { error: 'This endpoint is server-only' },
        { status: 403 }
      );
    }

    const body = await request.json();
    
    // Validate input with Zod
    const validationResult = DraftRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validationResult.error },
        { status: 400 }
      );
    }

    const { template, context, agreementId, userId, instructions } = validationResult.data;

    // Generate draft with anonymization
    const draft = await generateAgreementDraft({
      template,
      context,
      instructions,
    });

    // Save to database if agreementId provided
    if (agreementId && userId && prisma) {
      await prisma.agreement.update({
        where: { id: agreementId, userId },
        data: { content: draft, status: 'in_progress' },
      });
    }

    return NextResponse.json({ draft });
  } catch (error) {
    console.error('Draft generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate draft' },
      { status: 500 }
    );
  }
}

