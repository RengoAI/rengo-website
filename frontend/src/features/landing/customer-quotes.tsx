import { brandColor as c, brandFonts } from "@/brand-system";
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

/** The quote and its attribution. */
const INK = "#151718";

/**
 * The quotes, centred on white: the quote in the display face, the
 * attribution under it, and the quote picker under that. Every quote sits in
 * the same 229px band (the mockup's), so the picker never jumps.
 */
export const CustomerQuotes = () => {
  const [current, setCurrent] = useState(0);

  return (
    <Section
      aria-label="What our customers say"
      aria-roledescription="carousel"
      rhythm="none"
      bg={c.neutral.white}
      minH={{ lg: "600px" }}
      pt={{ base: "72px", lg: "118px" }}
      pb={{ base: "72px", lg: "100px" }}
      display="grid"
      justifyItems="center"
      alignContent="start"
      gap="18px"
    >
      <Box
        display="grid"
        position="relative"
        w="full"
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
            gridTemplateRows={{ base: "auto auto", lg: "229px auto" }}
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
              alignSelf="center"
              transform={index === current ? "none" : "translateY(6px)"}
              transition={
                index === current
                  ? "transform 320ms ease-out 130ms"
                  : "transform 0s 130ms"
              }
              _motionReduce={{ transition: "none", transform: "none" }}
              fontFamily={brandFonts.display}
              fontWeight={400}
              fontSize={{ base: "26px", md: "34px" }}
              lineHeight="1.2"
              letterSpacing="-0.88px"
              textAlign="center"
              textWrap="balance"
              color={INK}
            >
              {q.quote}
            </Text>
            <Box
              as="figcaption"
              textAlign="center"
              fontSize="14px"
              lineHeight="20px"
              letterSpacing="-0.15px"
            >
              <Text fontWeight={500} color={INK}>
                {q.role}
              </Text>
              <Text color="#4b555d">
                {q.size} {q.firm}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
      <Box display="flex" role="group" aria-label="Choose a quote">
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
            color={index === current ? INK : "#858f9a"}
            _hover={{ color: INK }}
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
