'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Glass morphism hero card */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="glass p-12 md:p-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient">
            Settlement Agreement
            <br />
            Drafting Made Simple
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
            AI-powered legal document generation with enterprise-grade security.
            <br />
            Draft professional settlement agreements in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" variant="gradient">
                Get Started
              </Button>
            </Link>
            <Link href="/dashboard/agreements/new">
              <Button size="lg" variant="outline">
                Create Agreement
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

