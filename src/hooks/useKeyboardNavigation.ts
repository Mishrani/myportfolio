import { useEffect } from 'react';
import type { NavItem } from '../types/portfolio';

interface UseKeyboardNavigationOptions {
  navItems: NavItem[];
  onResetFilter: () => void;
  onFocusFilter: () => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

/**
 * Adds lightweight keyboard shortcuts for section jumping (1-4),
 * focusing the work filter (/), and resetting active filters (Escape).
 */
export function useKeyboardNavigation({
  navItems,
  onResetFilter,
  onFocusFilter,
}: UseKeyboardNavigationOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (isEditableTarget(event.target)) {
        return;
      }

      if (event.key === 'Escape') {
        onResetFilter();
        return;
      }

      if (event.key === '/') {
        event.preventDefault();
        onFocusFilter();
        return;
      }

      const matched = navItems.find((item) => item.shortcut === event.key);
      if (!matched) {
        return;
      }

      const section = document.getElementById(matched.id);
      if (!section) {
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      section.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });

      const heading = section.querySelector<HTMLElement>('h2, h1');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navItems, onFocusFilter, onResetFilter]);
}
