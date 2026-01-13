
export interface WishlistItem {
  id: number;
  name: string;
  link: string;
  price: number;
  monthlyIncome: number;
  createdAt: string;
  purchased: boolean;
  imageData: string | null;
  isAiRecommendation?: boolean; // To distinguish AI items in the UI
  description?: string; // For AI items
}

export interface User {
  username: string;
  password?: string; // Used during auth check
}

export interface MonthlySummary {
  month: string;
  income: number;
  expense: number;
  items: WishlistItem[];
}

export type Theme = 'light' | 'dark';
