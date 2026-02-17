import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { VirtualCard } from '@/types';

interface CardsStore {
  cards: VirtualCard[];
  selectedCard: VirtualCard | null;
  isLoading: boolean;
  generateCard: (type: 'visa' | 'mastercard', color: string) => Promise<void>;
  freezeCard: (cardId: string) => void;
  unfreezeCard: (cardId: string) => void;
  deleteCard: (cardId: string) => void;
  selectCard: (card: VirtualCard | null) => void;
  rechargeCard: (cardId: string, amount: number) => void;
}

const generateCardNumber = () => {
  const prefix = '4';
  let number = prefix;
  for (let i = 0; i < 15; i++) {
    number += Math.floor(Math.random() * 10);
  }
  return number.replace(/(\d{4})(?=\d)/g, '$1 ');
};

const generateCVV = () => {
  return Math.floor(100 + Math.random() * 900).toString();
};

const generateExpiry = () => {
  const month = Math.floor(1 + Math.random() * 12).toString().padStart(2, '0');
  const year = (new Date().getFullYear() + 3).toString().slice(-2);
  return { month, year };
};

const mockCards: VirtualCard[] = [
  {
    id: '1',
    userId: '1',
    cardNumber: '4532 1234 5678 9012',
    cvv: '123',
    expiryMonth: '12',
    expiryYear: '27',
    cardholderName: 'AMADOU DIALLO',
    status: 'active',
    balance: 150000,
    limit: 500000,
    type: 'visa',
    color: 'emerald',
    createdAt: '2024-01-15T10:30:00Z',
    lastUsedAt: '2024-02-14T15:45:00Z',
  },
  {
    id: '2',
    userId: '1',
    cardNumber: '5425 8765 4321 0987',
    cvv: '456',
    expiryMonth: '08',
    expiryYear: '26',
    cardholderName: 'AMADOU DIALLO',
    status: 'active',
    balance: 75000,
    limit: 300000,
    type: 'mastercard',
    color: 'gold',
    createdAt: '2024-02-01T14:20:00Z',
    lastUsedAt: '2024-02-10T09:15:00Z',
  },
];

export const useCardsStore = create<CardsStore>()(
  persist(
    (set) => ({
      cards: mockCards,
      selectedCard: null,
      isLoading: false,

      generateCard: async (type: 'visa' | 'mastercard', color: string) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 2000));
        
        const expiry = generateExpiry();
        const newCard: VirtualCard = {
          id: Math.random().toString(36).substr(2, 9),
          userId: '1',
          cardNumber: generateCardNumber(),
          cvv: generateCVV(),
          expiryMonth: expiry.month,
          expiryYear: expiry.year,
          cardholderName: 'AMADOU DIALLO',
          status: 'active',
          balance: 0,
          limit: 500000,
          type,
          color,
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          cards: [...state.cards, newCard],
          isLoading: false,
        }));
      },

      freezeCard: (cardId: string) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === cardId ? { ...card, status: 'frozen' as const } : card
          ),
        }));
      },

      unfreezeCard: (cardId: string) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === cardId ? { ...card, status: 'active' as const } : card
          ),
        }));
      },

      deleteCard: (cardId: string) => {
        set((state) => ({
          cards: state.cards.filter((card) => card.id !== cardId),
          selectedCard: state.selectedCard?.id === cardId ? null : state.selectedCard,
        }));
      },

      selectCard: (card: VirtualCard | null) => {
        set({ selectedCard: card });
      },

      rechargeCard: (cardId: string, amount: number) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === cardId ? { ...card, balance: card.balance + amount } : card
          ),
        }));
      },
    }),
    {
      name: 'cards-storage',
    }
  )
);
