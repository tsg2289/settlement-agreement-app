import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { z } from 'zod';

const CreateAgreementSchema = z.object({
  title: z.string().min(1),
  content: z.string().optional(),
  templateId: z.string().optional().nullable(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validationResult = CreateAgreementSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validationResult.error },
        { status: 400 }
      );
    }

    // In production, get from session/auth
    const userId = 'temp-user-id'; // Replace with actual auth

    if (!prisma) {
      return NextResponse.json(
        { error: 'Database not configured. Please set DATABASE_URL in your environment variables.' },
        { status: 503 }
      );
    }

    const agreement = await prisma.agreement.create({
      data: {
        title: validationResult.data.title,
        content: validationResult.data.content || '',
        templateId: validationResult.data.templateId || null,
        userId,
      },
    });

    return NextResponse.json(agreement);
  } catch (error) {
    console.error('Error creating agreement:', error);
    return NextResponse.json(
      { error: 'Failed to create agreement' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // In production, get from session/auth
    const userId = 'temp-user-id'; // Replace with actual auth

    if (!prisma) {
      return NextResponse.json([]);
    }

    const agreements = await prisma.agreement.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json(agreements);
  } catch (error) {
    console.error('Error fetching agreements:', error);
    return NextResponse.json(
      { error: 'Failed to fetch agreements' },
      { status: 500 }
    );
  }
}

