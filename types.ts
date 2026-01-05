
export interface CaseStudy {
  problem: string;
  solution: string;
  keyFeatures: string[];
  metrics: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  caseStudy?: CaseStudy;
}

export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  points: string[];
  keyContribution: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}
