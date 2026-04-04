
import React from 'react';

export interface ProjectDetail {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  capacity: string;
  storage?: string;
  hardware: string[];
  impact: string;
  description: string;
  fullContent?: string;
  imageUrl: string;
  status: 'Complété' | 'En cours';
  kpis?: ProjectDetail[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  detailedContent: string;
  icon: React.ReactNode;
  benefits: string[];
}
