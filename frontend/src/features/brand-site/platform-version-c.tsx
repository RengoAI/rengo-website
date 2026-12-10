import {
  BrandPage,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { Outro } from "@/features/brand-site/brand-site-page";
import { HowWeWorkCards } from "@/features/brand-site/how-we-work-cards";
import { Hero, type Layer, LAYERS } from "@/features/brand-site/platform-page";
import { RevealBox } from "@/features/brand-site/reveal-box";
import {
  canon,
  CapabilityRow,
  geist,
  SiteFooter,
  SiteNav,
  Text,
} from "@/features/brand-site/shared";
import { LayerStack } from "@/motion-graphics/layer-stack";
import { Box, Flex, Stack } from "@chakra-ui/react";
import React, { useEffect, useRef, useState } from "react";

/**
 * Platform, version C: the live platform page's hero, layer content and How
 * we work, with version A's pinned layer stack in place of the per-layer
 * panels. The stack stays beside the copy on wide screens and lights each
 * layer as you read about it; below that, each layer brings its own.
 */

/** The diagram's labels, bottom to top: the layers' own titles. */
const LABELS = LAYERS.map((layer) => layer.title.trim());

/**
 * Which layer block is crossing the viewport's middle line: that layer is
 * the one the pinned diagram lights.
 */
const useActiveLayer = (blocks: React.RefObject<(HTMLDivElement | null)[]>) => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.layer));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    blocks.current?.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [blocks]);
  return active;
};

/** One layer's copy, laid out as on the live platform page. */
const LayerBlock = ({
  layer,
  index,
  blockRef,
}: {
  layer: Layer;
  index: number;
  blockRef: (el: HTMLDivElement | null) => void;
}) => (
  <Box
    ref={blockRef}
    data-layer={index}
    minH={{ lg: "70vh" }}
    display="flex"
    flexDirection="column"
    justifyContent="center"
    py={{ base: "40px", lg: "60px" }}
  >
    <RevealBox>
      <Stack gap={brandSpace.gap.md}>
        {/* Below lg there is no pinned diagram: each layer brings its own. */}
        <Box
          display={{ base: "block", lg: "none" }}
          w="240px"
          maxW="70%"
          pb="8px"
        >
          <LayerStack active={index} spread={40} />
        </Box>
        <Text
          as="h3"
          {...brandTypeStyle("h4")}
          color={brandSemantic["primary-text"]}
        >
          {layer.title}
        </Text>
        <Text
          {...geist(300)}
          fontSize="16px"
          lineHeight="24px"
          color={brandSemantic["secondary-text"]}
        >
          {layer.body}
        </Text>
        <Stack gap="0" pt={layer.listPadTop}>
          {layer.capabilities.map((title) => (
            <CapabilityRow key={title} title={title} rule={layer.rule} />
          ))}
        </Stack>
      </Stack>
    </RevealBox>
  </Box>
);

const Layers = ({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLDivElement>;
}) => {
  const blocks = useRef<(HTMLDivElement | null)[]>([]);
  const active = useActiveLayer(blocks);
  return (
    <Section
      ref={sectionRef}
      name="layers"
      rule
      pt={brandSpace.sectionY}
      pb={{ base: "40px", lg: "80px" }}
    >
      <RevealBox>
        <Text
          as="h2"
          {...canon(400)}
          fontSize={{ base: "32px", lg: "40px" }}
          lineHeight={{ base: "38px", lg: "46px" }}
          letterSpacing="-0.8px"
          color={brandSemantic["primary-text"]}
          maxW="520px"
          mx="auto"
          textAlign="center"
          css={{ textWrap: "balance" }}
        >
          A governed data architecture
        </Text>
      </RevealBox>
      <Grid12 mt={{ base: "8px", lg: "40px" }} alignItems="start">
        {/* Text 1–5, the sticky graphic 7–12, side by side in row 1. */}
        <GridCol
          start={{ lg: 7 }}
          span={{ lg: 6 }}
          gridRow={{ lg: 1 }}
          display={{ base: "none", lg: "block" }}
          position="sticky"
          top="60px"
          h="calc(100vh - 60px)"
        >
          <Flex h="full" align="center" pr="24px">
            <LayerStack active={active} labels={LABELS} />
          </Flex>
        </GridCol>
        <GridCol
          start={{ lg: 1 }}
          span={{ base: "full", md: 6, lg: 5 }}
          gridRow={{ lg: 1 }}
        >
          {LAYERS.map((layer, i) => (
            <LayerBlock
              key={layer.title}
              layer={layer}
              index={i}
              blockRef={(el) => {
                blocks.current[i] = el;
              }}
            />
          ))}
        </GridCol>
      </Grid12>
    </Section>
  );
};

export const PlatformVersionCPage = () => {
  const secondSection = useRef<HTMLDivElement>(null);
  return (
    <BrandPage>
      <SiteNav hero="light" trigger={secondSection} />
      <Hero />
      <Layers sectionRef={secondSection} />
      <HowWeWorkCards />
      <Outro />
      <SiteFooter />
    </BrandPage>
  );
};
