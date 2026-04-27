import { create } from 'zustand'

interface UIState {
  searchOpen: boolean
  graphOpen: boolean
  theme: 'light' | 'dark'
  setSearchOpen: (open: boolean) => void
  setGraphOpen: (open: boolean) => void
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
}

export const useStore = create<UIState>((set) => ({
  searchOpen: false,
  graphOpen: false,
  theme: 'light',
  setSearchOpen: (open) => set({ searchOpen: open }),
  setGraphOpen: (open) => set({ graphOpen: open }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  setTheme: (theme) => set({ theme }),
}))
