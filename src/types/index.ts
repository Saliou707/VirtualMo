export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  balance: number;
  currency: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  createdAt: string;
}

export interface VirtualCard {
  id: string;
  userId: string;
  cardNumber: string;
  cvv: string;
  expiryMonth: string;
  expiryYear: string;
  cardholderName: string;
  status: 'active' | 'frozen' | 'expired';
  balance: number;
  limit: number;
  type: 'visa' | 'mastercard';
  color: string;
  createdAt: string;
  lastUsedAt?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  cardId?: string;
  type: 'deposit' | 'withdrawal' | 'payment' | 'refund';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  description: string;
  merchant?: string;
  paymentMethod?: 'orange_money' | 'mtn_money' | 'wave' | 'mpesa' | 'card';
  createdAt: string;
}

export interface MobileMoneyProvider {
  id: string;
  name: string;
  code: 'orange_money' | 'mtn_money' | 'wave' | 'mpesa';
  logo: string;
  color: string;
  countries: string[];
}

export interface Country {
  code: string;
  name: string;
  flag: string;
  currency: string;
  phoneCode: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface DashboardStats {
  totalBalance: number;
  activeCards: number;
  totalTransactions: number;
  monthlySpending: number;
}
