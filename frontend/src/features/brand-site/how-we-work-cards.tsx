import {
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Section,
} from "@/brand-system";
import { RevealBox } from "@/features/brand-site/reveal-box";
import { geist, Text } from "@/features/brand-site/shared";
import { chakra, Flex, Stack } from "@chakra-ui/react";
import { useState } from "react";

/**
 * How we work as three cards in a row, one open at a time: hovering, focusing
 * or clicking a card widens it and shows its detail, and the other two narrow
 * to their titles. Below lg the cards stack and the open one shows its detail.
 */

const STAGES = [
  {
    n: "01",
    title: "Strategize",
    body: "We start with your sources, your workflows and the questions your team asks most.",
    detail: [
      "Source and workflow review",
      "The questions to answer first",
      "A rollout plan with your team",
    ],
  },
  {
    n: "02",
    title: "Build",
    body: "Our engineers configure ingestion, the ontology and your definitions around your data.",
    detail: [
      "Ingestion from your systems",
      "Ontology and definitions",
      "Reports and agents on top",
    ],
  },
  {
    n: "03",
    title: "Run & extend",
    body: "We run the platform with your team and extend it as your needs grow.",
    detail: [
      "Monitoring and data quality",
      "New sources and workflows",
      "Engineers on hand as you grow",
    ],
  },
];

const Card = chakra("button");

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const HowWeWorkCards = () => {
  const [open, setOpen] = useState(0);
  return (
    <Section
      name="how-we-work"
      pad="none"
      rule
      gap={{ base: "40px", lg: "64px" }}
      pt={{ base: "72px", md: "96px", lg: "140px" }}
      pb={brandSpace.sectionY}
    >
      <RevealBox w="560px" maxW="full">
        <Text
          as="h2"
          {...brandTypeStyle("h3")}
          color={brandSemantic["primary-text"]}
        >
          How we work
        </Text>
      </RevealBox>
      <RevealBox>
        <Flex
          gap="12px"
          direction={{ base: "column", lg: "row" }}
          h={{ base: "auto", lg: "440px" }}
        >
          {STAGES.map(({ n, title, body, detail }, i) => {
            const active = i === open;
            return (
              <Card
                key={n}
                type="button"
                aria-expanded={active}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
                gap="32px"
                textAlign="start"
                cursor="pointer"
                minW="0"
                overflow="hidden"
                flex={{ lg: `${active ? 2.4 : 1} 1 0` }}
                p={{ base: "20px", lg: "28px" }}
                rounded="4px"
                borderWidth="1px"
                borderColor={active ? c.blue.void : c.gray[225]}
                bg={active ? c.blue.void : c.neutral.white}
                color={active ? c.neutral.paper : brandSemantic["primary-text"]}
                transition={`flex 600ms ${EASE}, background-color 300ms ease, color 300ms ease, border-color 300ms ease`}
                _focusVisible={{
                  outline: `2px solid ${c.blue.signal}`,
                  outlineOffset: "2px",
                }}
                css={{
                  "@media (prefers-reduced-motion: reduce)": {
                    transition: "none",
                  },
                }}
              >
                <Text
                  {...geist()}
                  fontSize="12px"
                  lineHeight="16px"
                  color={active ? c.gray[300] : brandSemantic["tertiary-text"]}
                >
                  {n}
                </Text>
                <Stack
                  gap={active ? "16px" : "0"}
                  w={{ lg: "420px" }}
                  maxW="full"
                >
                  <Text as="h3" {...brandTypeStyle("h4")} color="inherit">
                    {title}
                  </Text>
                  <Stack
                    gap="20px"
                    display={{ base: active ? "flex" : "none", lg: "flex" }}
                    maxH={active ? "320px" : "0"}
                    overflow="hidden"
                    opacity={active ? 1 : 0}
                    transform={active ? "none" : "translateY(8px)"}
                    transition={
                      active
                        ? "opacity 400ms ease 200ms, transform 400ms ease 200ms"
                        : "opacity 150ms ease, transform 150ms ease"
                    }
                    aria-hidden={!active}
                  >
                    <Text
                      {...geist(300, "dark")}
                      fontSize="16px"
                      lineHeight="1.4"
                      color={c.gray[225]}
                    >
                      {body}
                    </Text>
                    <Stack gap="0">
                      {detail.map((item) => (
                        <Text
                          key={item}
                          {...geist(300, "dark")}
                          fontSize="14px"
                          lineHeight="20px"
                          py="10px"
                          borderTopWidth="1px"
                          borderColor="rgba(255, 255, 255, 0.16)"
                          color={c.neutral.paper}
                        >
                          {item}
                        </Text>
                      ))}
                    </Stack>
                  </Stack>
                </Stack>
              </Card>
            );
          })}
        </Flex>
      </RevealBox>
    </Section>
  );
};
