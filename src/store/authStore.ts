import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, AuthState } from '@/types';

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<User>, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  setLoading: (loading: boolean) => void;
}

const mockUser: User = {
  id: '1',
  firstName: 'Amadou',
  lastName: 'Diallo',
  email: 'amadou.diallo@email.com',
  phone: '+225 07 12 34 56 78',
  country: 'CI',
  balance: 250000,
  currency: 'XOF',
  kycStatus: 'verified',
  createdAt: '2024-01-15T10:30:00Z',
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        
        if (email && password) {
          set({ 
            user: mockUser, 
            isAuthenticated: true,
            isLoading: false 
          });
        } else {
          set({ isLoading: false });
          throw new Error('Invalid credentials');
        }
      },

      register: async (userData: Partial<User>, _password: string) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 2000));
        
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          firstName: userData.firstName || '',
          lastName: userData.lastName || '',
          email: userData.email || '',
          phone: userData.phone || '',
          country: userData.country || 'CI',
          balance: 0,
          currency: 'XOF',
          kycStatus: 'pending',
          createdAt: new Date().toISOString(),
        };
        
        set({ 
          user: newUser, 
          isAuthenticated: true,
          isLoading: false 
        });
      },

      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false,
          isLoading: false 
        });
      },

      updateUser: (userData: Partial<User>) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
