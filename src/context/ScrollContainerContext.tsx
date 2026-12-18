import { createContext, useContext, type ReactNode, type RefObject } from 'react';

interface ScrollContainerContextValue {
  scrollContainerRef: RefObject<HTMLDivElement | null>;
  scrollToTop: () => void;
  scrollToSection: (sectionId: string) => void;
}

const ScrollContainerContext = createContext<ScrollContainerContextValue | null>(null);

interface ScrollContainerProviderProps {
  scrollContainerRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}

export function ScrollContainerProvider({
  scrollContainerRef,
  children,
}: ScrollContainerProviderProps) {
  const scrollToTop = () => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const cleanId = sectionId.replace(/^#/, '');
    if (cleanId === 'top') {
      scrollToTop();
      return;
    }
    const target = document.getElementById(cleanId);
    const container = scrollContainerRef.current;
    if (target && container) {
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const nextTop = Math.max(0, container.scrollTop + (targetRect.top - containerRect.top));
      container.scrollTo({ top: nextTop, behavior: 'smooth' });
      return;
    }
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ScrollContainerContext.Provider
      value={{ scrollContainerRef, scrollToTop, scrollToSection }}
    >
      {children}
    </ScrollContainerContext.Provider>
  );
}

export function useScrollContainer() {
  const ctx = useContext(ScrollContainerContext);
  if (!ctx) {
    throw new Error('useScrollContainer must be used within a ScrollContainerProvider');
  }
  return ctx;
}
