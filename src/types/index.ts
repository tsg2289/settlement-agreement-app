export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Agreement {
  id: string;
  title: string;
  content: string;
  templateId?: string;
  status: 'draft' | 'in_progress' | 'completed';
  metadata?: Record<string, any>;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DraftRequest {
  template: string;
  context: Record<string, any>;
  instructions?: string;
}

export interface AnonymizationMapping {
  [key: string]: string;
}

