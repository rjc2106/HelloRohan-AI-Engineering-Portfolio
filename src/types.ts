export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  techStack: string[];
  impact?: string;
  demoUrl?: string;
  tags?: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  techStack: string[];
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  category?: string;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  coursework?: string[];
}

export interface Node {
  id: string;
  type: 'source' | 'prompt' | 'llm' | 'vectorDb' | 'output';
  label: string;
  x: number;
  y: number;
  connectedTo: string[];
}

export interface Message {
  sender: 'user' | 'system' | 'rohan';
  text: string;
  timestamp: string;
}
