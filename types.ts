
export interface Subscriber {
  id: string;
  name: string;
  username: string;
  ip: string;
  startDate: string; // ISO string format
  endDate: string; // ISO string format
  amount: number;
  paid: boolean;
  avatar?: string; // base64 string
}

export type FilterType =
  | 'all'
  | 'active'
  | 'expired'
  | 'expiringSoon'
  | 'expiringToday'
  | 'paid'
  | 'unpaid';

export type SubscriptionStatus = 'active' | 'expiringSoon' | 'expired' | 'expiringToday';

export interface Stats {
  total: number;
  active: number;
  expired: number;
  expiringSoon: number;
  expiringToday: number;
  totalIncome: number;
  paidIncome: number;
  unpaidIncome: number;
  paidCount: number;
  unpaidCount: number;
}
