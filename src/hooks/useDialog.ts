import { useEffect, useRef, RefObject } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Module-level stack so nested overlays (e.g. SizeGuide over the product
// modal) behave: only the topmost dialog handles Escape/Tab, and the body
// scroll-lock is reference-counted across all open dialogs.
const dialogStack: object[] = [];
let scrollLockCount = 0;
let savedOverflow = '';

/**
 * Shared modal/drawer behaviour: initial focus, focus trap, Escape to
 * close, body scroll-lock, and focus returned to the trigger on close.
 * Safe to nest: only the topmost open dialog responds to keys.
 */
export const useDialog = (
  isOpen: boolean,
  onClose: () => void,
  containerRef: RefObject<HTMLElement>
) => {
  // Keep the latest onClose without re-running the dialog effect (and
  // stealing focus) whenever a parent re-renders with an inline callback.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return;
    const container = containerRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const entry = {};
    dialogStack.push(entry);
    const isTopmost = () => dialogStack[dialogStack.length - 1] === entry;

    if (scrollLockCount === 0) {
      savedOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    scrollLockCount += 1;

    const focusables = () =>
      container
        ? Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
            (el) => el.offsetParent !== null || el === document.activeElement
          )
        : [];

    // Move focus inside (first focusable, else the container itself).
    const initial = focusables()[0];
    if (initial) {
      initial.focus();
    } else if (container) {
      container.setAttribute('tabindex', '-1');
      container.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isTopmost()) return;
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !container) return;
      const items = focusables();
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!container.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      const idx = dialogStack.indexOf(entry);
      if (idx !== -1) dialogStack.splice(idx, 1);
      scrollLockCount = Math.max(0, scrollLockCount - 1);
      if (scrollLockCount === 0) {
        document.body.style.overflow = savedOverflow;
      }
      // Return focus only to a live element outside this (closing) dialog,
      // so nested closes land back in the still-open parent dialog and a
      // full teardown lands back on the original trigger.
      if (
        previouslyFocused &&
        document.contains(previouslyFocused) &&
        !(container && container.contains(previouslyFocused))
      ) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, containerRef]);
};
