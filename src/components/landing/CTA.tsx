'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function CTA() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass-strong p-12 md:p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Start drafting professional settlement agreements today with AI assistance.
          </p>
          <Link href="/dashboard">
            <Button size="lg" variant="gradient">
              Start Drafting Now
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

