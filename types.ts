
export interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  category: string;
  imageUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

export enum Page {
  Home = 'HOME',
  Blog = 'BLOG',
  Marketplace = 'MARKETPLACE',
  Store = 'STORE',
  About = 'ABOUT'
}
