import { brandColor as c, brandTypeStyle } from "@/brand-system";
import { Section } from "@/components/layout/section";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { Box, Text } from "@chakra-ui/react";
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

/** The cards (Figma 555:7471): the open one mist with ink type, the closed
 * ones ink with white. */
const OPEN_BG = c.blue.mist;
const CLOSED_BG = c.blue.ink;
/** The open card's share of the row: 783px beside two 280.5px cards. */
const OPEN_GROW = 783 / 280.5;

/** A step's number in Caption MD and title in Header 4, each in its tone. */
const numberType = (open: boolean) =>
  brandTypeStyle("captionMd", open ? "light" : "dark");
const titleType = (open: boolean) => ({
  ...brandTypeStyle("h4", open ? "light" : "dark"),
  textWrap: "balance" as const,
});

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
        gap="8px"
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
              borderRadius="4px"
              flexBasis={{ md: 0 }}
              flexGrow={{ md: open ? OPEN_GROW : 1 }}
              minW="0"
              minH={{ base: "350px", md: "clamp(400px, 35vw, 504px)" }}
              bg={open ? OPEN_BG : CLOSED_BG}
              boxShadow={
                open
                  ? `inset 0 1px 12px 0 color-mix(in srgb, ${c.blue.void} 4%, transparent)`
                  : "none"
              }
              color={open ? c.blue.ink : c.neutral.white}
              transition="flex-grow 550ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease, color 300ms ease"
              _motionReduce={{ transition: "none" }}
              display="flex"
            >
              {/* The number at the top, the title and body at the foot. */}
              <Box
                position="relative"
                flex="1"
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
                gap="20px"
                p="20px"
              >
                <Text aria-hidden {...numberType(open)}>
                  {String(index + 1).padStart(2, "0")}
                </Text>
                <Box>
                  <Text as="h3" {...titleType(open)}>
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
                        {...brandTypeStyle("bodyMd")}
                        // Keep line breaks stable while the panel expands.
                        w={{ base: "min(100%, 515px)", md: "515px" }}
                        maxW="full"
                        textWrap="pretty"
                      >
                        {body}
                      </Text>
                    </Box>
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
                  borderRadius: "4px",
                }}
              />
            </Box>
          );
        })}
      </Box>
    </Section>
  );
};
