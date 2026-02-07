export interface Skill {
  id?: number;
  name: string;
  category: string;
  proficiencyLevel: number;
  iconUrl?: string;
}

export interface PastEmployment {
  id?: number;
  companyName: string;
  jobRole: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
  responsibilities?: string[];
}

export interface Certification {
  id?: number;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}