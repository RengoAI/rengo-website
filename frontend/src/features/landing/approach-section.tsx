import { brandColor as c } from "@/brand-system";
import { Section } from "@/components/layout/section";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Image, Text } from "@chakra-ui/react";
import { useState } from "react";

const HOW_WE_WORK = [
  {
    title: "Define the strategy",
    body: "We work with your team to understand your business, identify opportunities, and prioritize where AI can have the greatest impact.",
  },
  {
    title: "Build and deploy",
    body: "We connect your systems, organize your data, and build the tools your team needs to put it to work.",
  },
  {
    title: "Support and scale",
    body: "We maintain what we build and expand into new departments, data sources, and workflows.",
  },
] as const;

/** The open card's paper, which the halftone artwork is painted on. */
const OPEN_BG = "#f3f2ee";
const CLOSED_BG = "#444c61";
/** The open card's share of the row: 783px beside two 272.5px cards. */
const OPEN_GROW = 783 / 272.5;

const STEP_TYPE = {
  fontSize: { base: "24px", md: "clamp(20px, 2vw, 28px)" },
  lineHeight: "1.18",
  letterSpacing: "-0.32px",
  textWrap: "balance",
} as const;

export const ApproachSection = () => {
  const [active, setActive] = useState(0);

  return (
    <Section id="how-we-work" rhythm="tight">
      <Text as="h2" {...SECTION_TITLE} maxW="full" color={c.blue.ink}>
        From strategy to deployment
      </Text>
      <Box
        as="ol"
        containerType="inline-size"
        display="flex"
        flexDirection={{ base: "column", md: "row" }}
        gap="16px"
        mt={{ base: "28px", md: "40px" }}
        listStyleType="none"
      >
        {HOW_WE_WORK.map(({ title, body }, index) => {
          const open = index === active;
          return (
            <Box
              as="li"
              key={title}
              position="relative"
              overflow="hidden"
              borderRadius="12px"
              flexBasis={{ md: 0 }}
              flexGrow={{ md: open ? OPEN_GROW : 1 }}
              minW="0"
              minH={{ base: "350px", md: "clamp(400px, 35vw, 504px)" }}
              bg={open ? OPEN_BG : CLOSED_BG}
              boxShadow={open ? "inset 0 1px 6px 0 #0000001a" : "none"}
              color={open ? c.blue.ink : c.neutral.white}
              transition="flex-grow 550ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease, color 300ms ease"
              _motionReduce={{ transition: "none" }}
            >
              {/* An 800px square at (35, -21) in the mockup's 783px card. */}
              <Image
                src="/img/rebrand/platform/halftone-ellipse.webp"
                alt=""
                aria-hidden
                position="absolute"
                maxW="none"
                w={{ base: "max(100%, 420px)", md: "max(102.2%, 560px)" }}
                aspectRatio={1}
                left={{ base: "50%", md: "4.47%" }}
                top={{ base: "auto", md: "-4.24%" }}
                bottom={{ base: "-230px", md: "auto" }}
                transform={{ base: "translateX(-50%)", md: "none" }}
                opacity={open ? 1 : 0}
                transition="opacity 300ms ease"
                _motionReduce={{ transition: "none" }}
                pointerEvents="none"
                // Feather the artwork's graded ground into the card's paper.
                css={{
                  maskImage:
                    "linear-gradient(to right, transparent, black 6%, black 94%, transparent), linear-gradient(to bottom, transparent, black 12%)",
                  maskComposite: "intersect",
                }}
              />
              <Box
                position="relative"
                px="20px"
                pt={open ? "20px" : "32px"}
                pb="20px"
                transition="padding 300ms ease"
                _motionReduce={{ transition: "none" }}
              >
                <Text aria-hidden {...STEP_TYPE} fontWeight={open ? 450 : 400}>
                  {String(index + 1).padStart(2, "0")}
                </Text>
                <Text
                  as="h3"
                  {...STEP_TYPE}
                  mt={open ? "8px" : 0}
                  fontWeight={open ? 450 : 350}
                >
                  {title}
                </Text>
                <Box
                  display="grid"
                  gridTemplateRows={{ md: open ? "1fr" : "0fr" }}
                  opacity={{ md: open ? 1 : 0 }}
                  transition={
                    open
                      ? "grid-template-rows 400ms ease, opacity 250ms ease 150ms"
                      : "grid-template-rows 400ms ease, opacity 120ms ease"
                  }
                  _motionReduce={{ transition: "none" }}
                >
                  <Box overflow="hidden">
                    <Text
                      id={`deployment-step-${index}`}
                      pt="8px"
                      fontSize="16px"
                      lineHeight="1.25"
                      letterSpacing="-0.31px"
                      // Keep line breaks stable while the panel expands.
                      w={{ base: "min(100%, 325px)", md: "325px" }}
                      maxW="full"
                      textWrap="pretty"
                    >
                      {body}
                    </Text>
                  </Box>
                </Box>
              </Box>
              <Box
                as="button"
                display={{ base: "none", md: "block" }}
                position="absolute"
                inset={0}
                aria-label={title}
                aria-expanded={open}
                aria-describedby={`deployment-step-${index}`}
                cursor="pointer"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                _focusVisible={{
                  outline: `2px solid ${open ? c.blue.ink : "white"}`,
                  outlineOffset: "-5px",
                  borderRadius: "12px",
                }}
              />
            </Box>
          );
        })}
      </Box>
    </Section>
  );
};
