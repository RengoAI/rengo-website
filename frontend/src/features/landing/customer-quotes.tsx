import { Section } from "@/components/layout/section";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box, chakra, Text } from "@chakra-ui/react";
import React from "react";

const QUOTES = [
  {
    size: "$3.5B",
    firm: "mid-market PE firm",
    quote:
      "“Everyone has been asking for a single source of truth. Rengo brings it all together, and we're excited to roll it out across the firm.”",
    role: "Investment Associate",
  },
  {
    size: "$20B+",
    firm: "real estate fund",
    quote:
      "“It was really impressive how quickly you were able to adapt and add new features within the system. Once I gave you access to some of our high-level data, you could turn around, understand it, and funnel it in pretty quickly.”",
    role: "VP of Data & AI Strategy",
  },
  {
    size: "$1B",
    firm: "growth equity fund",
    quote:
      "“Rengo has evolved tremendously in just a few months. Being able to centralize our portfolio data, recall every deal we've evaluated, and make that knowledge instantly accessible across the team is incredibly powerful and something we're genuinely excited about.”",
    role: "Senior Associate",
  },
];

const QUOTE_ADVANCE = 8000;

export const CustomerQuotes: React.FC = () => {
  const [i, setI] = React.useState(0);
  const n = QUOTES.length;
  // Advances on its own, looping, until someone picks a quote; paused
  // while the pointer is over the section or focus is in it, and never
  // with reduced motion.
  const reduced = usePrefersReducedMotion();
  const [picked, setPicked] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (picked || paused || reduced || n < 2) return;
    const id = window.setTimeout(() => setI((k) => (k + 1) % n), QUOTE_ADVANCE);
    return () => window.clearTimeout(id);
  }, [i, picked, paused, reduced, n]);
  const go = (k: number) => {
    setPicked(true);
    setI(k);
  };
  return (
    <Section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label="What our customers say"
      rhythm="none"
      bg="site.bg.footer"
      textAlign="center"
      py={{ base: "40px", md: "48px" }}
      minH={{ base: "500px", lg: "600px" }}
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      gap="20px"
    >
      {/* Sharing a grid cell lets the longest quote reserve space for every slide. */}
      <Box
        display="grid"
        alignItems="center"
        maxW="880px"
        aria-live={picked ? "polite" : "off"}
      >
        {QUOTES.map((q, index) => (
          <Box
            as="figure"
            key={q.role}
            gridArea="1 / 1"
            aria-hidden={index !== i}
            visibility={index === i ? "visible" : "hidden"}
            opacity={index === i ? 1 : 0}
            transition="opacity 400ms ease, visibility 400ms"
            _motionReduce={{ transition: "none" }}
          >
            <Text
              as="blockquote"
              fontFamily="body"
              fontSize={{ base: "21px", md: "26px", lg: "36px" }}
              fontWeight={300}
              letterSpacing="-0.025em"
              lineHeight="1.25"
              textWrap="balance"
              color="site.fg.strong"
            >
              {q.quote}
            </Text>
            <Box as="figcaption" mt="32px" textStyle="body.sm">
              <Text color="site.fg.strong" fontWeight={500}>
                {q.role}
              </Text>
              <Text color="site.fg.muted">
                {q.size} {q.firm}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
      <Box display="flex" aria-label="Choose a quote" role="group">
        {QUOTES.map((q, index) => (
          <chakra.button
            key={q.role}
            type="button"
            aria-label={`Quote ${index + 1} of ${n}`}
            aria-current={index === i || undefined}
            onClick={() => go(index)}
            className="group"
            p="12px"
            cursor="pointer"
          >
            <Box
              boxSize="6px"
              borderRadius="full"
              bg={index === i ? "site.fg.strong" : "soot.400"}
              _groupHover={{ bg: "site.fg.strong" }}
            />
          </chakra.button>
        ))}
      </Box>
    </Section>
  );
};
