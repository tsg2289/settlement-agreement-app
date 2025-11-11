import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { prisma } from '@/lib/db';

async function getAgreements() {
  // In production, get from session/auth
  const userId = 'temp-user-id'; // Replace with actual auth
  try {
    if (!prisma) {
      return [];
    }
    return await prisma.agreement.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      take: 10,
    });
  } catch (error) {
    // If no agreements exist yet, return empty array
    return [];
  }
}

export default async function DashboardPage() {
  const agreements = await getAgreements();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-gradient">Dashboard</h1>
          <p className="text-gray-600">Manage your settlement agreements</p>
        </div>
        <Link href="/dashboard/agreements/new">
          <Button variant="gradient" size="lg">
            + New Agreement
          </Button>
        </Link>
      </div>

      {agreements.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-xl text-gray-600 mb-4">No agreements yet</p>
          <Link href="/dashboard/agreements/new">
            <Button variant="gradient">Create Your First Agreement</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agreements.map((agreement) => (
            <Link key={agreement.id} href={`/dashboard/agreements/${agreement.id}`}>
              <Card className="hover:scale-105 transition-transform cursor-pointer h-full">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{agreement.title}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {agreement.content.substring(0, 150)}...
                </p>
                <div className="flex justify-between items-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    agreement.status === 'completed' ? 'bg-green-100 text-green-800' :
                    agreement.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {agreement.status}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(agreement.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

