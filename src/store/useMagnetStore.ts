import { create } from 'zustand';
import { type Magnet } from '../types';

// sanat joilla alotetaan
const initialWords = ['summer', 'night', 'is', 'hot', 'and', 'code', 'bug', 'beautiful', 'dark', 'light'];

// lisäsanat joita voi ladata
const expansionPack = ['dream', 'broken', 'rain', 'silent', 'blue', 'fire', 'lost', 'wild', 'soft', 'deep'];

interface MagnetStore {
  magnets: Magnet[];
  updateMagnet: (id: string, x: number, y: number, status: 'bank' | 'fridge') => void;
  loadExpansionPack: () => void;
}

export const useMagnetStore = create<MagnetStore>((set) => ({
  // luodaan magneetit initialWordsistä
  magnets: initialWords.map((word, i) => ({
    id: `magnet-${i}`,
    word,
    status: 'bank',
    x: 0,
    y: 0,
  })),

  // päivitetään magneetin sijainti ja status ku droppaa
  updateMagnet: (id, x, y, status) =>
    set((state) => ({
      magnets: state.magnets.map((m) =>
        m.id === id ? { ...m, x, y, status } : m
      ),
    })),

  // ladataan lisää sanoja pankkiin
  loadExpansionPack: () =>
    set((state) => {
      const newMagnets: Magnet[] = expansionPack.map((word, i) => ({
        id: `expansion-${i}`,
        word,
        status: 'bank',
        x: 0,
        y: 0,
      }));
      const existingWords = state.magnets.map((m) => m.word);
      const filtered = newMagnets.filter((m) => !existingWords.includes(m.word));
      return { magnets: [...state.magnets, ...filtered] };
    }),
}));