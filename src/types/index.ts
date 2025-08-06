export interface User {
  id: string;
  email: string;
  name: string;
  theme: 'light' | 'dark';
  fontSize: 'small' | 'medium' | 'large';
}

export interface Post {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  category: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}