import { useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

const subscribe = (notify: () => void) => {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", notify);
  return () => mql.removeEventListener("change", notify);
};

/**
 * True when the primary input can hover (mouse, trackpad). False on
 * touch-only devices, where hover effects would stick after a tap.
 */
export const useHoverCapable = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
