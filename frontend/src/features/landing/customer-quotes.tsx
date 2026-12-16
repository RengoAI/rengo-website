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

const Img = chakra("img");

/**
 * The quotes, left-aligned beside an office photo (483 × 526 in the
 * mockup), with the attribution and the quote picker under the quote.
 */
export const CustomerQuotes = () => {
  const [current, setCurrent] = useState(0);

  return (
    <Section
      aria-label="What our customers say"
      aria-roledescription="carousel"
      rhythm="none"
      bg="#fafafa"
      pt={{ base: "72px", lg: "133px" }}
      pb={{ base: "72px", lg: "36px" }}
      display="grid"
      gridTemplateColumns={{
        base: "1fr",
        lg: "minmax(0, 880px) minmax(0, 483px)",
      }}
      justifyContent="space-between"
      alignItems="start"
      gap={{ base: "48px", lg: "32px" }}
    >
      <Box display="grid" gap="13px" justifyItems="start">
        <Box
          display="grid"
          position="relative"
          aria-live="polite"
          aria-atomic="true"
        >
          {QUOTES.map((q, index) => (
            <Box
              as="figure"
              key={q.role}
              gridArea="1 / 1"
              // Only the shown quote takes space, so the picker sits right
              // under its attribution; the photo sets the section's height.
              position={index === current ? "relative" : "absolute"}
              inset={index === current ? undefined : "0 0 auto 0"}
              display="grid"
              alignContent="start"
              gap="33px"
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
                fontFamily={brandFonts.display}
                fontWeight={400}
                fontSize={{ base: "28px", md: "36px" }}
                lineHeight="1.2"
                letterSpacing="-0.88px"
                textWrap="balance"
                color={c.blue.ink}
              >
                {q.quote}
              </Text>
              <Box
                as="figcaption"
                pl={{ lg: "9px" }}
                fontSize="14px"
                lineHeight="20px"
                letterSpacing="-0.15px"
                color={c.blue.ink}
              >
                <Text fontWeight={500}>{q.role}</Text>
                <Text>
                  {q.size} {q.firm}
                </Text>
              </Box>
            </Box>
          ))}
        </Box>
        <Box
          display="flex"
          ml={{ lg: "9px" }}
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
              color={index === current ? "#151718" : "#858f9a"}
              _hover={{ color: "#151718" }}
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
      </Box>
      <Img
        src="/img/rebrand/home/quote-office.webp"
        alt=""
        loading="lazy"
        display="block"
        w="full"
        aspectRatio="483 / 526"
        objectFit="cover"
      />
    </Section>
  );
};
