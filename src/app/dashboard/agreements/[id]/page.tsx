import { notFound } from 'next/navigation';
import AgreementEditor from '@/components/agreements/AgreementEditor';
import AIDraftAssistant from '@/components/agreements/AIDraftAssistant';
import { prisma } from '@/lib/db';

async function getAgreement(id: string) {
  // In production, verify user ownership
  const userId = 'temp-user-id'; // Replace with actual auth
  try {
    if (!prisma) {
      return null;
    }
    return await prisma.agreement.findFirst({
      where: { id, userId },
    });
  } catch (error) {
    return null;
  }
}

export default async function AgreementPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agreement = await getAgreement(id);

  if (!agreement) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2 text-gradient">{agreement.title}</h1>
        <p className="text-gray-600">
          Status: <span className="font-semibold capitalize">{agreement.status}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <AgreementEditor
            agreementId={agreement.id}
            initialContent={agreement.content}
          />
        </div>
        <div>
          <AIDraftAssistant
            agreementId={agreement.id}
            template={agreement.content}
          />
        </div>
      </div>
    </div>
  );
}

