import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Transaction } from '@/types';

interface TransactionsStore {
  transactions: Transaction[];
  isLoading: boolean;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt'>) => void;
  getTransactionsByCard: (cardId: string) => Transaction[];
  getRecentTransactions: (limit?: number) => Transaction[];
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    userId: '1',
    cardId: '1',
    type: 'deposit',
    amount: 100000,
    currency: 'XOF',
    status: 'completed',
    description: 'Recharge via Orange Money',
    paymentMethod: 'orange_money',
    createdAt: '2024-02-14T10:30:00Z',
  },
  {
    id: '2',
    userId: '1',
    cardId: '1',
    type: 'payment',
    amount: 25000,
    currency: 'XOF',
    status: 'completed',
    description: 'Netflix Subscription',
    merchant: 'Netflix',
    createdAt: '2024-02-13T18:45:00Z',
  },
  {
    id: '3',
    userId: '1',
    cardId: '2',
    type: 'deposit',
    amount: 50000,
    currency: 'XOF',
    status: 'completed',
    description: 'Recharge via Wave',
    paymentMethod: 'wave',
    createdAt: '2024-02-12T14:20:00Z',
  },
  {
    id: '4',
    userId: '1',
    cardId: '1',
    type: 'payment',
    amount: 15000,
    currency: 'XOF',
    status: 'completed',
    description: 'Spotify Premium',
    merchant: 'Spotify',
    createdAt: '2024-02-10T09:15:00Z',
  },
  {
    id: '5',
    userId: '1',
    cardId: '2',
    type: 'payment',
    amount: 45000,
    currency: 'XOF',
    status: 'completed',
    description: 'AWS Services',
    merchant: 'Amazon Web Services',
    createdAt: '2024-02-08T16:30:00Z',
  },
  {
    id: '6',
    userId: '1',
    type: 'deposit',
    amount: 200000,
    currency: 'XOF',
    status: 'completed',
    description: 'Recharge via MTN Mobile Money',
    paymentMethod: 'mtn_money',
    createdAt: '2024-02-05T11:00:00Z',
  },
];

export const useTransactionsStore = create<TransactionsStore>()(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      isLoading: false,

      addTransaction: (transactionData) => {
        const newTransaction: Transaction = {
          ...transactionData,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          transactions: [newTransaction, ...state.transactions],
        }));
      },

      getTransactionsByCard: (cardId: string) => {
        return get().transactions.filter((t) => t.cardId === cardId);
      },

      getRecentTransactions: (limit = 5) => {
        return get().transactions.slice(0, limit);
      },
    }),
    {
      name: 'transactions-storage',
    }
  )
);
