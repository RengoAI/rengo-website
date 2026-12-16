import { Section } from "@/components/layout/section";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Text } from "@chakra-ui/react";
import React from "react";

const INTRO =
  "We combine our platform, engineering, and strategic expertise to change the economics of how organizations operate";

export const LandingIntro = () => {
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
    <Section
      rhythm="compact"
      display="grid"
      placeItems="center"
      minH={{ base: "420px", md: "500px", lg: "610px" }}
    >
      <Text
        as="h2"
        ref={heading}
        aria-label={INTRO}
        textStyle="site.statement"
        color="site.fg.strong"
        textWrap="balance"
        textAlign="center"
        maxW={{ md: "75%", lg: "66.667%" }}
      >
        {reveal(INTRO)}
      </Text>
    </Section>
  );
};
