'use client';

import { useState, useEffect } from 'react';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

interface AgreementEditorProps {
  agreementId: string;
  initialContent: string;
  onSave?: (content: string) => void;
}

export default function AgreementEditor({
  agreementId,
  initialContent,
  onSave,
}: AgreementEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setContent(initialContent);
  }, [initialContent]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/agreements/${agreementId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error('Failed to save');

      onSave?.(content);
      alert('Agreement saved successfully!');
    } catch (error) {
      console.error('Error saving agreement:', error);
      alert('Failed to save agreement. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-gradient">Agreement Editor</h3>
        <Button onClick={handleSave} isLoading={isSaving} variant="gradient">
          Save Changes
        </Button>
      </div>
      <Textarea
        rows={20}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="font-mono text-sm"
        placeholder="Start typing your agreement..."
      />
    </Card>
  );
}

