export type NavLink = {
  label: string;
  href: string;
};

export type Leader = {
  id: number;
  name: string;
  title: string;
  bio: string;
  image: string;
  social: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
};

export type Plan = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge?: string;
};

export type Testimonial = {
  id: number;
  name: string;
  title: string;
  avatar: string;
  quote: string;
  rating: number;
};

export type Stat = {
  value: string;
  label: string;
  icon: string;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};
