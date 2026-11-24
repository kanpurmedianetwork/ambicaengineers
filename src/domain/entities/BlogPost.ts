export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  title: string;
  content: string[];
  subsections?: {
    title: string;
    content: string[];
  }[];
  table?: BlogTable;
  callout?: {
    type: 'tip' | 'warning' | 'info';
    title?: string;
    text: string;
  };
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: 'Hydraulics & Pumps' | 'Hot Press Technology' | 'Filtration & Reliability' | 'Valves & Control' | 'Wood Panel Solutions';
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: {
    name: string;
    role: string;
  };
  featuredImage: string;
  imageAlt: string;
  summary: string;
  keywords: string[];
  sections: BlogSection[];
  relatedProductSlugs?: string[];
  faqs: BlogFAQ[];
}
