export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
}

export interface Industry {
  id: string;
  name: string;
  challenges: string[];
  requirements: string[];
  tempRanges: { item: string; range: string }[];
  solutions: string[];
  messagingAngle: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  clientProfile: string;
  challenge: string;
  solution: string;
  results: string[];
  timeline: string;
  industry: string;
  metrics: { label: string; before: string; after: string }[];
}

export interface Testimonial {
  name: string;
  title: string;
  organization: string;
  industry: string;
  project: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Partner {
  name: string;
  equipmentType: string;
  specialization: string;
  keyBenefits: string[];
  geographicCoverage: string;
}
