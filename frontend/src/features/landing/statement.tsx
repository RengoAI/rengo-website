import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Text, type TextProps } from "@chakra-ui/react";
import React from "react";

export const Statement = ({
  children,
  ...props
}: TextProps & { children: string }) => {
  const heading = React.useRef<HTMLHeadingElement>(null);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    const element = heading.current;
    if (!element || reduced) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.querySelectorAll("[data-letter]").forEach((letter, i) => {
        // Scatter the reveal in a stable order on each visit.
        const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
        letter.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 600,
          delay: (seed - Math.floor(seed)) * 900,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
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

  return (
    <Text
      as="h2"
      ref={heading}
      aria-label={children}
      textStyle="site.statement"
      textWrap="balance"
      {...props}
    >
      {reveal(children)}
    </Text>
  );
};
