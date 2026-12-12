import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { INK_BG } from "@/components/site/site-constants";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { Box, chakra, SimpleGrid, Text } from "@chakra-ui/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { PhotoFinish } from "./photo-finish";

const Card = chakra(Link);

const offerings = [
  {
    title: "Data Intelligence Platform",
    description: "A secure foundation for your data",
    action: "Explore the platform",
    hash: "",
    photo: "investor-relations",
    background: "#172338",
    filter: "blur(12px) saturate(0.52)",
    scale: "scale(3, 1.12)",
  },
  {
    title: "Applied AI",
    description: "Hands-on expertise from strategy through deployment",
    action: "How we work",
    hash: "#how-we-work",
    photo: "legal-compliance",
    background: "#25282D",
    filter: "blur(4px) saturate(0.62)",
    scale: "scale(1.08)",
  },
];

export const WhatWeDoSection = () => (
  <Section
    rhythm="compact"
    data-nav-dark=""
    bg={INK_BG}
    bgImage="linear-gradient(transparent, rgba(0, 0, 0, 0.45) 85%)"
  >
    <Text
      as="h2"
      {...SECTION_TITLE}
      maxW="full"
      fontSize={{ base: "clamp(15px, 5vw, 32px)", lg: "40px" }}
      color="site.fg.onDark"
    >
      Our technology and expertise
    </Text>
    <SimpleGrid
      columns={{ base: 1, md: 2 }}
      gap="gridGutter"
      mt={{ base: "16px", md: "40px" }}
    >
      {offerings.map(
        ({
          title,
          description,
          action,
          hash,
          photo,
          background,
          filter,
          scale,
        }) => (
          <Card
            key={title}
            to={{ pathname: rootRoute({}).platform({}).$, hash }}
            position="relative"
            isolation="isolate"
            overflow="hidden"
            borderRadius="12px"
            bg={background}
            color="site.fg.onDark"
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="flex-end"
            textAlign="center"
            containerType="inline-size"
            px={{ base: "16px", lg: "24px" }}
            pb={{ base: "32px", lg: "clamp(44px, 4vw, 64px)" }}
            minH={{ base: "380px", lg: "clamp(440px, 42vw, 600px)" }}
            _focusVisible={{
              outline: "2px solid",
              outlineOffset: "4px",
              outlineColor: "site.fg.strong",
            }}
            css={{
              "& svg": {
                opacity: 0,
                transition: "opacity 180ms ease",
                _motionReduce: { transition: "none" },
              },
              "@media (hover: hover)": {
                "&:hover svg": { opacity: 1 },
                "&:hover [data-action]": { paddingRight: "36px" },
              },
            }}
          >
            <Box
              position="absolute"
              inset="0"
              zIndex="-1"
              backgroundImage={`url(/img/rebrand/use-case-${photo}.webp)`}
              backgroundSize="cover"
              backgroundPosition="center top"
              filter={filter}
              transform={scale}
              css={{
                maskImage:
                  "linear-gradient(180deg, black 18%, rgba(0,0,0,0.2) 48%, transparent 78%)",
              }}
            />
            <PhotoFinish />
            <Text
              position="relative"
              as="h3"
              fontFamily="body"
              fontWeight="300"
              fontSize={{ base: "min(8.5cqw, 26px)", lg: "min(8.5cqw, 32px)" }}
              letterSpacing="-0.035em"
              lineHeight="1.1"
              whiteSpace="nowrap"
            >
              {title}
            </Text>
            <Text
              position="relative"
              mt="12px"
              minH={{ md: "3em", lg: "auto" }}
              fontSize="16px"
              lineHeight="1.5"
              textWrap="balance"
            >
              {description}
            </Text>
            <Box
              as="span"
              data-action=""
              position="relative"
              mt={{ base: "20px", lg: "28px" }}
              borderRadius="full"
              bg="white"
              color="site.fg.strong"
              px="18px"
              py="10px"
              fontSize="14px"
              lineHeight="20px"
              transition="padding 180ms ease"
              _motionReduce={{ transition: "none" }}
            >
              {action}
              <ArrowRight
                aria-hidden
                size={16}
                strokeWidth={1.5}
                style={{ position: "absolute", right: 14, top: 12 }}
              />
            </Box>
          </Card>
        ),
      )}
    </SimpleGrid>
  </Section>
);
