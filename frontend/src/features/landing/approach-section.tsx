import { Section } from "@/components/layout/section";
import { GRAIN_TILE, SECTION_TITLE } from "@/components/site/site-styles";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

const HOW_WE_WORK = [
  {
    title: "Understand your business",
    background:
      "linear-gradient(169deg, #25272c 5%, #746e65 19%, #c6bbaa 25%, #5f5c59 30%, #222328 35%, #777675 41%, #202126 54%)",
    body: "We work with your team to understand how decisions are made, where work slows down, and what’s missing from the data.",
  },
  {
    title: "Set priorities",
    background:
      "radial-gradient(ellipse 34% 85% at 69% 0%, #e2cfac, transparent 65%), linear-gradient(115deg, #172621 12%, #627f73 31%, #263935 41%, #869483 53%, #24332c 65%)",
    body: "We identify where better data and tools can make the biggest difference, then build a roadmap around your business priorities and existing systems.",
  },
  {
    title: "Build and implement",
    background:
      "linear-gradient(186deg, #a8b4bf 4%, #607789 19%, #314150 25%, #94a5ae 31%, #566c80 40%, #1e2831 52%)",
    body: "We connect your systems, organize your data, and build the tools your team needs to put it to work.",
  },
  {
    title: "Support and grow",
    background:
      "radial-gradient(ellipse 100% 38% at 16% 19%, #d7aa7d, transparent 62%), linear-gradient(147deg, #796456 20%, #432f29 36%, #a8785d 42%, #302623 52%)",
    body: "We maintain the systems we build and work with your team to bring new departments, data sources, and workflows onto the platform.",
  },
] as const;

export const ApproachSection = () => {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (picked || reduced) return;
    const timer = window.setInterval(
      () => setActive((i) => (i + 1) % HOW_WE_WORK.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [picked, reduced]);

  const pick = (index: number) => {
    setPicked(true);
    setActive(index);
  };

  return (
    <Section id="how-we-work" bg="site.bg.surface">
      <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.strong">
        A partner from strategy to deployment
      </Text>
      <Box
        as="ol"
        containerType="inline-size"
        display="flex"
        flexDirection={{ base: "column", md: "row" }}
        gap="gridGutter"
        mt={{ base: "16px", md: "40px" }}
        listStyleType="none"
      >
        {HOW_WE_WORK.map(({ title, body, background }, index) => {
          const open = index === active;
          return (
            <Box
              as="li"
              key={title}
              position="relative"
              overflow="hidden"
              borderRadius="12px"
              flexBasis={{ md: 0 }}
              flexGrow={{ md: open ? 2.2 : 1 }}
              minW="0"
              minH={{ base: "280px", md: "clamp(360px, 31vw, 480px)" }}
              display="flex"
              alignItems="flex-end"
              bg="#19191b"
              color="site.fg.onDark"
              transition="flex-grow 550ms cubic-bezier(0.22, 1, 0.36, 1)"
              _motionReduce={{ transition: "none" }}
            >
              <Box
                position="absolute"
                inset="-24px"
                bgImage={background}
                filter="blur(15px)"
              />
              <Box
                position="absolute"
                inset="0"
                bgImage="linear-gradient(transparent 15%, rgba(15,15,17,0.75) 65%, #151517)"
              />
              <Box
                position="absolute"
                inset="0"
                bgImage={GRAIN_TILE}
                bgSize="200px 200px"
                opacity={0.07}
              />
              <Box
                position="relative"
                w="full"
                p={{ base: "20px", md: "14px", lg: "20px", xl: "26px" }}
              >
                <Text
                  as="h3"
                  fontFamily="body"
                  fontWeight="300"
                  fontSize={{
                    base: "24px",
                    md: "17px",
                    lg: "21px",
                    xl: "24px",
                  }}
                  letterSpacing="-0.035em"
                  lineHeight="1.12"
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
                      fontSize={{ base: "16px", md: "14px", lg: "16px" }}
                      lineHeight="1.45"
                      // Keep line breaks stable while the panel expands.
                      w={{ md: "min(35cqw, 44ch)" }}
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
                onMouseEnter={() => pick(index)}
                onFocus={() => pick(index)}
                onClick={() => pick(index)}
                _focusVisible={{
                  outline: "2px solid white",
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
