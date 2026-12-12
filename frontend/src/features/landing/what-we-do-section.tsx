import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { chakra, SimpleGrid, Text } from "@chakra-ui/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const Card = chakra(Link);

const offerings = [
  { title: "Data Intelligence Platform", hash: "", background: "#222326" },
  { title: "Applied AI Services", hash: "#how-we-work", background: "#302E2C" },
];

export const WhatWeDoSection = () => (
  <Section bg="site.bg.surface" pt="0">
    <Text
      as="h2"
      {...SECTION_TITLE}
      maxW="full"
      fontSize={{ base: "clamp(15px, 5vw, 32px)", lg: "40px" }}
      color="site.fg.strong"
    >
      Our technology and expertise
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2 }}
      gap="gridGutter"
      mt={{ base: "16px", md: "40px" }}
    >
      {offerings.map(({ title, hash, background }) => (
        <Card
          key={title}
          to={{ pathname: rootRoute({}).platform({}).$, hash }}
          borderRadius="12px"
          bg={background}
          color="site.fg.onDark"
          display="flex"
          alignItems="flex-end"
          justifyContent="space-between"
          gap="16px"
          p={{ base: "20px", lg: "32px" }}
          minH={{ base: "180px", md: "clamp(220px, 22vw, 312px)" }}
          _focusVisible={{
            outline: "2px solid",
            outlineOffset: "4px",
            outlineColor: "site.fg.strong",
          }}
          css={{
            "& svg": {
              flexShrink: 0,
              opacity: 0,
              transition: "opacity 180ms ease",
              _motionReduce: { transition: "none" },
            },
            "@media (hover: hover)": {
              "&:hover svg": { opacity: 1 },
            },
          }}
        >
          <Text
            as="h3"
            fontFamily="body"
            fontWeight="300"
            fontSize={{ base: "22px", lg: "28px" }}
            letterSpacing="-0.035em"
            lineHeight="1.1"
          >
            {title}
          </Text>
          <ArrowRight aria-hidden size={26} strokeWidth={1.5} />
        </Card>
      ))}
    </SimpleGrid>
  </Section>
);
