import { Section } from "@/components/layout/section";
import { Box, chakra, Text } from "@chakra-ui/react";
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
      bg="site.bg.page"
      textAlign="center"
      py={{ base: "40px", md: "48px" }}
      minH={{ base: "500px", lg: "600px" }}
      display="grid"
      alignContent="center"
      alignItems="center"
      gap="18px"
    >
      {/* The tallest quote sets the row height so the attribution stays put. */}
      <Box
        display="grid"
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
              textStyle="site.quote"
              textWrap="balance"
              color="site.fg.strong"
            >
              {q.quote}
            </Text>
            <Box
              as="figcaption"
              fontSize="14px"
              lineHeight="18px"
              fontWeight={350}
            >
              <Text color="site.fg.strong" lineHeight="18px" fontWeight={450}>
                {q.role}
              </Text>
              <Text
                color="site.fg.muted"
                fontSize="14px"
                lineHeight="18px"
                fontWeight={350}
              >
                {q.size} {q.firm}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
      <Box
        display="flex"
        justifyContent="center"
        role="group"
        aria-label="Choose a quote"
      >
        {QUOTES.map((quote, index) => (
          <chakra.button
            key={quote.role}
            type="button"
            aria-label={`Quote ${index + 1} of ${QUOTES.length}`}
            aria-current={index === current || undefined}
            onClick={() => setCurrent(index)}
            w="40px"
            h="44px"
            display="grid"
            placeItems="center"
            cursor="pointer"
            color={index === current ? "site.fg.strong" : "site.border.control"}
            _hover={{ color: "site.fg.strong" }}
            _focusVisible={{
              outline: "2px solid",
              outlineColor: "site.fg.strong",
            }}
            transition="color 200ms"
            _motionReduce={{ transition: "none" }}
            _before={{
              content: '""',
              width: "30px",
              height: "2px",
              borderRadius: "4px",
              bg: "currentColor",
            }}
          />
        ))}
      </Box>
    </Section>
  );
};
