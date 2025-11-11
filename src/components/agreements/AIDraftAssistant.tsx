'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Textarea from '@/components/ui/Textarea';

interface AIDraftAssistantProps {
  agreementId: string;
  template?: string;
  onDraftGenerated?: (draft: string) => void;
}

export default function AIDraftAssistant({
  agreementId,
  template = '',
  onDraftGenerated,
}: AIDraftAssistantProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [context, setContext] = useState('');
  const [instructions, setInstructions] = useState('');
  const [generatedDraft, setGeneratedDraft] = useState('');

  const handleGenerate = async () => {
    if (!context.trim()) {
      alert('Please provide context information');
      return;
    }

    setIsGenerating(true);
    try {
      let parsedContext;
      try {
        parsedContext = JSON.parse(context || '{}');
      } catch {
        // If not valid JSON, treat as plain text
        parsedContext = { notes: context };
      }

      const response = await fetch('/api/ai/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          template: template || 'Standard settlement agreement template',
          context: parsedContext,
          agreementId,
          instructions,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate draft');

      const data = await response.json();
      setGeneratedDraft(data.draft);
      onDraftGenerated?.(data.draft);
    } catch (error) {
      console.error('Error generating draft:', error);
      alert('Failed to generate draft. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold mb-2 text-gradient">AI Draft Assistant</h3>
        <p className="text-gray-600">
          Provide context and let AI help draft your agreement. All data is anonymized before processing.
        </p>
      </div>

      <Textarea
        label="Context (JSON format or plain text)"
        placeholder='{"party1": "John Doe", "party2": "ABC Corp", "amount": 50000, ...}'
        rows={6}
        value={context}
        onChange={(e) => setContext(e.target.value)}
      />

      <Textarea
        label="Additional Instructions (Optional)"
        placeholder="Any specific requirements or modifications..."
        rows={3}
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
      />

      <Button
        onClick={handleGenerate}
        variant="gradient"
        isLoading={isGenerating}
        disabled={!context.trim()}
      >
        Generate Draft
      </Button>

      {generatedDraft && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold mb-2">Generated Draft:</h4>
          <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200">
            <pre className="whitespace-pre-wrap text-sm text-gray-800">
              {generatedDraft}
            </pre>
          </div>
        </div>
      )}
    </Card>
  );
}

