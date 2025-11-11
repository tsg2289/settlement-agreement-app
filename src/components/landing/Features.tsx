'use client';

import Card from '@/components/ui/Card';

const features = [
  {
    title: 'AI-Powered Drafting',
    description: 'Leverage advanced AI to draft professional settlement agreements quickly and accurately.',
    icon: '🤖',
  },
  {
    title: 'Enterprise Security',
    description: 'SOC2 compliant with end-to-end encryption and secure data handling.',
    icon: '🔒',
  },
  {
    title: 'Data Privacy',
    description: 'Automatic anonymization of sensitive information before AI processing.',
    icon: '🛡️',
  },
  {
    title: 'Template System',
    description: 'Customizable templates for various settlement agreement types.',
    icon: '📄',
  },
  {
    title: 'Real-time Collaboration',
    description: 'Work seamlessly with your team on agreement drafts.',
    icon: '👥',
  },
  {
    title: 'Modern UI/UX',
    description: 'Beautiful, intuitive interface designed for legal professionals.',
    icon: '✨',
  },
];

export default function Features() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">
          Powerful Features
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12">
          Everything you need to draft settlement agreements efficiently
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:scale-105 transition-transform">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

