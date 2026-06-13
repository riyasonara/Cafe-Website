export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  tags?: string[];
  isNew?: boolean;
  isBestseller?: boolean;
}

export type MenuCategory =
  | "coffee"
  | "cold-drinks"
  | "tea"
  | "breakfast"
  | "desserts"
  | "sandwiches";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: Author;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  review: string;
  rating: number;
  role?: string;
  location?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  social: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface CafeEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  image: string;
  location: string;
  capacity: number;
  price?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface CareerPosition {
  id: string;
  title: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SignatureDrink {
  id: string;
  name: string;
  tagline: string;
  description: string;
  story: string;
  image: string;
  ingredients: string[];
  color: string;
}
