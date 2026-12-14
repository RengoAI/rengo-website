import { Section } from "@/components/layout/section";
import { Box, chakra, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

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

export const CustomerQuotes = () => {
  const [current, setCurrent] = useState(0);

  return (
    <Section
      aria-label="What our customers say"
      aria-roledescription="carousel"
      rhythm="none"
      bg="white"
      textAlign="center"
      py={{ base: "40px", md: "48px" }}
      minH={{ base: "500px", lg: "600px" }}
      display="grid"
      gridTemplateColumns={{ base: "1fr 1fr", lg: "44px minmax(0, 1fr) 44px" }}
      alignContent="center"
      alignItems="center"
      gap={{ base: "20px", lg: "32px" }}
    >
      {/* The tallest quote sets the row height so the attribution stays put. */}
      <Box
        display="grid"
        gridColumn={{ base: "1 / -1", lg: "2" }}
        gridRow="1"
        justifySelf="center"
        maxW="880px"
        aria-live="polite"
        aria-atomic="true"
      >
        {QUOTES.map((q, index) => (
          <Box
            as="figure"
            key={q.role}
            gridArea="1 / 1"
            display="grid"
            gridTemplateRows="1fr auto"
            alignItems="center"
            gap="32px"
            aria-hidden={index !== current}
            visibility={index === current ? "visible" : "hidden"}
            opacity={index === current ? 1 : 0}
            transition={
              index === current
                ? "opacity 280ms ease 130ms"
                : "opacity 130ms ease, visibility 0s 130ms"
            }
            _motionReduce={{ transition: "none" }}
          >
            <Text
              as="blockquote"
              transform={index === current ? "none" : "translateY(6px)"}
              transition={
                index === current
                  ? "transform 320ms ease-out 130ms"
                  : "transform 0s 130ms"
              }
              _motionReduce={{ transition: "none", transform: "none" }}
              fontFamily="body"
              fontSize={{ base: "21px", md: "26px", lg: "34px" }}
              fontWeight={400}
              letterSpacing="-0.025em"
              lineHeight="1.35"
              textWrap="balance"
              color="site.fg.strong"
            >
              {q.quote}
            </Text>
            <Box as="figcaption" fontSize="16px" lineHeight="1.5">
              <Text color="site.fg.strong" fontWeight={500}>
                {q.role}
              </Text>
              <Text color="site.fg.muted" fontSize="15px">
                {q.size} {q.firm}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
      {[
        { label: "Previous quote", icon: ArrowLeft, step: -1 },
        { label: "Next quote", icon: ArrowRight, step: 1 },
      ].map(({ label, icon: Icon, step }) => (
        <chakra.button
          key={label}
          type="button"
          aria-label={label}
          onClick={() =>
            setCurrent((i) => (i + step + QUOTES.length) % QUOTES.length)
          }
          gridRow={{ base: "2", lg: "1" }}
          gridColumn={step < 0 ? "1" : { base: "2", lg: "3" }}
          justifySelf={step < 0 ? "end" : "start"}
          display="grid"
          placeItems="center"
          boxSize="44px"
          borderRadius="full"
          cursor="pointer"
          color="site.fg.strong"
          _hover={{ bg: "site.bg.footer" }}
        >
          <Icon size={24} strokeWidth={1.5} aria-hidden />
        </chakra.button>
      ))}
    </Section>
  );
};
