import { cssEaseOut } from "@/motion";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import React from "react";

/**
 * A heading whose letters fade in, in a scattered but stable order, each time
 * it comes into view. Put the returned ref on the heading, give it the text
 * as its `aria-label`, and render `reveal(text)` inside it (the letters are
 * hidden from assistive tech). With reduced motion it is the plain text.
 */
export const useLetterReveal = <T extends HTMLElement>() => {
  const ref = React.useRef<T>(null);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    const element = ref.current;
    if (!element || reduced) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.querySelectorAll("[data-letter]").forEach((letter, i) => {
        // Scatter the reveal in a stable order on each visit.
        const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
        letter.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 600,
          delay: (seed - Math.floor(seed)) * 900,
          easing: cssEaseOut,
          fill: "backwards",
        });
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  const reveal = (text: string) =>
    reduced
      ? text
      : text.split(" ").map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && " "}
            <span aria-hidden style={{ whiteSpace: "nowrap" }}>
              {[...word].map((letter, j) => (
                <span data-letter key={j}>
                  {letter}
                </span>
              ))}
            </span>
          </React.Fragment>
        ));

  return { ref, reveal };
};
