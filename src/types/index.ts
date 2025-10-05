export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  sector: string;
  description?: string;
  trending?: boolean;
}

export interface Trade {
  id: string;
  symbol: string;
  type: 'buy' | 'sell';
  shares: number;
  price: number;
  date: string;
  total: number;
}

export interface Holding {
  symbol: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
  currentValue: number;
  gain: number;
  returnPercent: number;
}

export interface Portfolio {
  totalValue: number;
  totalGain: number;
  totalGainPercent: number;
  buyingPower: number;
  holdings: Holding[];
  trades: Trade[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  traderLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  totalTrades: number;
  winRate: number;
  achievements: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress?: number;
  maxProgress?: number;
}

export interface NotificationSettings {
  tradeAlerts: boolean;
  priceAlerts: boolean;
  marketNews: boolean;
  achievements: boolean;
  weeklyReport: boolean;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  currency: string;
  notifications: NotificationSettings;
}
