import { Section } from "@/components/layout/section";
import { CARD_TITLE, SECTION_TITLE } from "@/components/site/site-styles";
import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { seededRandom } from "@/components/site/canvas/canvas-utils";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { Box, chakra, Text } from "@chakra-ui/react";
import { useState } from "react";

/** The four layers of the foundation, top to bottom. */
const FOUNDATION_LAYERS = [
  {
    title: "Applications",
    description: "Software built around how your business works",
  },
  {
    title: "Agents",
    description: "AI that handles work across systems",
  },
  {
    title: "Ontology",
    description: "A map of your data and how it’s used",
  },
  {
    title: "Infrastructure",
    description: "A secure foundation that connects data and powers AI",
  },
] as const;

const LABEL_X = 0.75;
const labelY = (index: number) => 0.24 + index * 0.195;

// Each trajectory passes through its control and levels off toward the edge.
const LayerCurve = ({ index, active }: { index: number; active: boolean }) => {
  const ref = useStaticCanvas((ctx, width, height) => {
    const random = seededRandom(4417 + index);
    const y = (x: number) => {
      const t = x / LABEL_X;
      const progress = t * t * (2 - t);
      return height * (0.86 - (0.86 - labelY(index)) * progress);
    };
    const scale = Math.min(1.4, Math.max(0.8, width / 620));
    const blue = "#08569f";
    ctx.beginPath();
    for (let x = 0; x <= width; x++) ctx.lineTo(x, y(x / width));
    ctx.strokeStyle = blue;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = scale;
    ctx.stroke();
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.fillStyle = "#7aade7";
    ctx.globalAlpha = 0.15;
    ctx.fill();

    for (let i = 0; i < width * 2.5; i++) {
      const x = random();
      const spread = 4 + 12 * Math.sin(5 * x + index * 0.4) ** 2;
      const offset = (2 * random() - 1) * spread * random() ** 2;
      ctx.fillStyle = random() > 0.75 ? "#3a8ad3" : blue;
      ctx.globalAlpha = 0.35 + random() * 0.6;
      ctx.beginPath();
      ctx.arc(
        x * width,
        y(x) + offset * scale,
        scale * (0.65 + random() * 0.7),
        0,
        2 * Math.PI,
      );
      ctx.fill();
    }
  });

  return (
    <CanvasFill
      ref={ref}
      pointerEvents="none"
      opacity={active ? 1 : 0.28}
      transition="opacity 180ms ease"
      _motionReduce={{ transition: "none" }}
    />
  );
};

export const FoundationSection = () => {
  const [active, setActive] = useState(0);
  const layer = FOUNDATION_LAYERS[active];

  return (
    <Section
      bg="white"
      display="grid"
      gridTemplateColumns={{ md: "42fr 56fr" }}
      gridTemplateRows={{ md: "1fr 1fr" }}
      alignContent="center"
      columnGap="gridGutter"
      rowGap={{ base: "28px", md: "56px" }}
      py={{ base: "52px", md: "96px", lg: "120px" }}
      minH={{ md: "760px", lg: "clamp(780px, 58.5vw, 880px)" }}
    >
      <Text
        as="h2"
        {...SECTION_TITLE}
        color="site.fg.strong"
        alignSelf="end"
        maxW="480px"
      >
        The operating layer for enterprise AI
      </Text>
      <Box
        gridRow={{ md: "1 / 3" }}
        gridColumn={{ md: "2" }}
        alignSelf="center"
        position="relative"
        overflow="hidden"
        borderRadius="12px"
        border="1px solid #48658b18"
        w="full"
        h={{
          base: "clamp(330px, 100vw, 460px)",
          md: "clamp(390px, 39vw, 640px)",
        }}
        background="radial-gradient(ellipse at 42% 42%, white, transparent 62%), linear-gradient(#f3f7fc, #e2ebf8)"
      >
        {FOUNDATION_LAYERS.map(({ title }, index) => (
          <LayerCurve key={title} index={index} active={active === index} />
        ))}
        {FOUNDATION_LAYERS.map(({ title }, index) => (
          <chakra.button
            key={title}
            type="button"
            position="absolute"
            left={`${LABEL_X * 100}%`}
            top={`${labelY(index) * 100}%`}
            transform="translate(-50%, -50%)"
            aria-pressed={active === index}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            cursor="pointer"
            minH="44px"
            w={{ base: "128px", lg: "156px" }}
            fontSize={{ base: "14px", lg: "16px" }}
            borderRadius="8px"
            border="1px solid #17467725"
            bg={active === index ? "#08569f" : "white"}
            color={active === index ? "white" : "site.fg.strong"}
            boxShadow="0 2px 8px #1746770d"
            focusVisibleRing="outside"
          >
            {title}
          </chakra.button>
        ))}
      </Box>
      <Box
        alignSelf="start"
        maxW="375px"
        minH="100px"
        aria-live="polite"
        aria-atomic="true"
      >
        <Text
          as="h3"
          {...CARD_TITLE}
          fontSize={{ base: "24px", lg: "28px" }}
          color="site.fg.strong"
        >
          {layer.title}
        </Text>
        <Text mt="12px" fontSize="16px" lineHeight="1.5" color="site.fg">
          {layer.description}
        </Text>
      </Box>
    </Section>
  );
};
