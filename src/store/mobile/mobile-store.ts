import { create } from 'zustand';
import { persist } from 'zustand/middleware';
// import { mockCategories } from '@/app/(menu)/data/mock-data';

interface MobileState {
  activeCategory: string;
  activeTab: string;
  isMenuOpen: boolean;
}

interface MobileActions {
  setActiveCategory: (category: string) => void;
  setActiveTab: (tab: string) => void;
  openMenu: () => void;
  closeMenu: () => void;
}

export const useMobileStore = create<MobileState & MobileActions>()(
  persist(
    (set) => ({
      activeCategory: '',
      activeTab: 'menu',
      isMenuOpen: false,
      setActiveCategory: (category) => set({ activeCategory: category }),
      setActiveTab: (tab) => set({ activeTab: tab }),
      openMenu: () => set({ isMenuOpen: true }),
      closeMenu: () => set({ isMenuOpen: false }),
    }),
    {
      name: 'mobile-storage',
      partialize: (state) => ({ activeCategory: state.activeCategory, activeTab: state.activeTab }),
    },
  ),
);
