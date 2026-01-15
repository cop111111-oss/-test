
export interface Post {
  id: string;
  title: string;
  category: 'Portfolio' | 'News';
  description: string;
  content: string;
  imageUrl: string;
  date: string;
}

export interface SiteSettings {
  brandName: string;
  primaryColor: string;
  heroTitle: string;
  heroSubtitle: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

export interface VisitorStat {
  date: string;
  visitors: number;
}
