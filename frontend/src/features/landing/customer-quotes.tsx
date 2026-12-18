import {
  BrandText,
  brandColor as c,
  brandSemantic,
  brandSpace,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { Box, chakra, Flex, Stack } from "@chakra-ui/react";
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
 * The quotes on the paper ground: the quote in Display 3 at the top left, the
 * attribution and the quote picker under it, and an office photo across the
 * right half, set lower.
 */
export const CustomerQuotes = () => {
  const [current, setCurrent] = useState(0);

  return (
    <Section
      name="quotes"
      aria-label="What our customers say"
      aria-roledescription="carousel"
      pad="none"
      py={{ base: brandSpace.sectionY, lg: "64px" }}
      bg={c.neutral.paper}
    >
      <Grid12 rowGap={brandSpace.gap.lg}>
        <GridCol span={{ base: "full", md: 6, lg: 5 }}>
          <Stack gap={brandSpace.gap.md} align="flex-start" maxW="471px">
            <Box display="grid" w="full" aria-live="polite" aria-atomic="true">
              {QUOTES.map((q, index) => (
                <Stack
                  as="figure"
                  key={q.role}
                  gridArea="1 / 1"
                  // Only the shown quote takes space, so the picker sits
                  // right under its attribution.
                  position={index === current ? "relative" : "absolute"}
                  inset={index === current ? undefined : "0 0 auto 0"}
                  gap={brandSpace.gap.md}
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
                  <BrandText
                    as="blockquote"
                    variant="d3"
                    color={c.blue.ink}
                    textWrap="balance"
                    transform={index === current ? "none" : "translateY(6px)"}
                    transition={
                      index === current
                        ? "transform 320ms ease-out 130ms"
                        : "transform 0s 130ms"
                    }
                    _motionReduce={{ transition: "none", transform: "none" }}
                  >
                    {q.quote}
                  </BrandText>
                  <Box as="figcaption" color={c.blue.ink}>
                    <BrandText variant="label">{q.role}</BrandText>
                    <BrandText variant="bodySm">
                      {q.size} {q.firm}
                    </BrandText>
                  </Box>
                </Stack>
              ))}
            </Box>
            <Flex ml="-5px" role="group" aria-label="Choose a quote">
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
                  color={index === current ? c.blue.ink : c.neutral.slate}
                  _hover={{ color: c.blue.ink }}
                  _focusVisible={{
                    outline: `2px solid ${brandSemantic["link-button"]}`,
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
            </Flex>
          </Stack>
        </GridCol>
        <GridCol
          start={{ base: 1, md: 1, lg: 7 }}
          span={{ base: "full", lg: 6 }}
          pt={{ lg: "172px" }}
        >
          <Img
            src="/img/rebrand/home/quote-office.webp"
            alt=""
            loading="lazy"
            display="block"
            w="full"
            aspectRatio="658 / 418"
            objectFit="cover"
            rounded="4px"
          />
        </GridCol>
      </Grid12>
    </Section>
  );
};
