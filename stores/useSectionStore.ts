import { create } from 'zustand';

interface SectionState {
  activeSection: string;
  scrollPosition: number;
  isScrolled: boolean;
  sectionOffsets: Record<string, number>;
}

interface SectionActions {
  setActiveSection: (section: string) => void;
  updateScrollPosition: (position: number) => void;
  setSectionOffsets: (offsets: Record<string, number>) => void;
  getActiveSectionAtPosition: (position: number) => string;
}

export const useSectionStore = create<SectionState & SectionActions>((set, get) => ({
  activeSection: 'home',
  scrollPosition: 0,
  isScrolled: false,
  sectionOffsets: {},

  setActiveSection: (section) => set({ activeSection: section }),
  updateScrollPosition: (position) => {
    const isScrolled = position > 50;
    set({ scrollPosition: position, isScrolled });
  },
  setSectionOffsets: (offsets) => set({ sectionOffsets: offsets }),
  getActiveSectionAtPosition: (position) => {
    const { sectionOffsets } = get();
    const sections = Object.entries(sectionOffsets)
      .sort((a, b) => b[1] - a[1])
      .filter(([, offset]) => position >= offset);
    return sections[0]?.[0] || 'home';
  },
}));