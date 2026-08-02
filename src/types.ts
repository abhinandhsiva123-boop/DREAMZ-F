export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
  image: string;
  category: 'manufacturing' | 'sourcing' | 'bulk' | 'custom';
}

export interface FabricSwatch {
  id: string;
  name: string;
  category: string;
  composition: string;
  gsm: number; // Grams per square meter
  weave: string;
  durabilityScore: number; // 1-10
  breathability: string;
  colorOptions: string[];
  recommendedFor: string[];
  image: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  keyFeatures: string[];
  popularFabrics: string[];
  iconName: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StatItem {
  number: string;
  label: string;
  subtitle: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  companyName: string;
  location: string;
  industry: string;
  quote: string;
  contactPerson: string;
  role: string;
  logoText: string;
  rating: number;
}

export interface QuoteConfig {
  sector: string;
  uniformType: string;
  fabricType: string;
  quantity: number;
  customBranding: string[];
  fullName: string;
  organizationName: string;
  email: string;
  phone: string;
  notes: string;
}

export interface CompanyBranding {
  logoUrl?: string; // Image base64 or URL
  name: string; // e.g., DREAMZ
  tagline: string; // e.g., Fabrics & Garments
  logoIcon?: string; // Shield, Crown, Scissors, Gem, Minimal
}
