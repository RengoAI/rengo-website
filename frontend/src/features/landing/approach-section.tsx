import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Text } from "@chakra-ui/react";
import { useState } from "react";
import { ApproachArt } from "./approach-art";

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

export const ApproachSection = () => {
  const [active, setActive] = useState(0);

  return (
    <Section id="how-we-work" bg="site.bg.ink" data-nav-dark="" rhythm="tight">
      <Text
        as="h2"
        {...SECTION_TITLE}
        fontWeight={300}
        maxW="full"
        color="site.fg.onDark"
      >
        From strategy to deployment
      </Text>
      <Box
        as="ol"
        containerType="inline-size"
        display="flex"
        flexDirection={{ base: "column", md: "row" }}
        gap="gridGutter"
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
              flexGrow={{ md: open ? 2 : 1 }}
              minW="0"
              minH={{ base: "350px", md: "clamp(400px, 35vw, 540px)" }}
              display="flex"
              flexDirection="column"
              justifyContent="space-between"
              bg={open ? "site.bg.haze" : "site.bg.storm"}
              color={open ? "site.bg.ink" : "site.fg.onDark"}
              transition="flex-grow 550ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease, color 300ms ease"
              _motionReduce={{ transition: "none" }}
            >
              <Box
                position="relative"
                mt={{ base: "12px", md: "24px" }}
                h={{ base: "156px", md: "clamp(176px, 18vw, 280px)" }}
              >
                <ApproachArt index={index} active={open} />
              </Box>
              <Box
                position="relative"
                w="full"
                p={{ base: "24px", md: "18px", lg: "24px", xl: "32px" }}
              >
                <Text
                  as="h3"
                  {...CARD_TITLE}
                  fontWeight={open ? 400 : 300}
                  fontSize={{
                    base: "1.5rem",
                    md: "clamp(19px, 2vw, 28px)",
                  }}
                  textWrap="balance"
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
                      pt="12px"
                      fontSize="1rem"
                      lineHeight="22px"
                      fontWeight={350}
                      // Keep line breaks stable while the panel expands.
                      w={{ md: "min(42cqw, 44ch)" }}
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
                  outline: "2px solid currentColor",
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
