import { colSpanWidth, Grid, GridCol } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { LayerLights } from "./layer-lights";
import { INK_BG, NAV_H } from "@/components/site/site-constants";
import { useScrollFrame } from "@/shared/hooks/use-scroll-frame";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { GRID_COLUMNS } from "@/theme/tokens/layout";
import { Box, chakra, Image, Text } from "@chakra-ui/react";
import React from "react";

const ART = "/img/rebrand/";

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

/** Columns reserved for each layer's label and description. */
const FOUNDATION_COPY_SPAN = 7;

/** Consistent text blocks align with the graphics without connector lines. */
const FoundationLayer: React.FC<{ title: string; description: string }> = ({
  title,
  description,
}) => (
  <Box display="flex" flexDirection="column" gap="10px" alignItems="flex-start">
    <Text
      as="h3"
      fontFamily="body"
      fontSize={{ base: "1.375rem", lg: "1.625rem" }}
      fontWeight={300}
      lineHeight="1.2"
      letterSpacing="-0.035em"
      color="white"
    >
      {title}
    </Text>
    <Text
      fontSize="clamp(1rem, 1.55vw, 1.0625rem)"
      lineHeight="1.45"
      color="white"
    >
      {description}
    </Text>
  </Box>
);

// Source sizes (w, h in px) of the foundation layer renders, one per layer
// in FOUNDATION_LAYERS order. Every render shows at the same width.
const FOUNDATION_LAYER_SIZES: [number, number][] = [
  [1297, 782],
  [1297, 782],
  [1297, 872],
  [1297, 872],
];
/** Each render tucks this share of its height under the one above. */
const FOUNDATION_LAYER_OVERLAP = 0.3;
/** Widest a render gets; narrower when its column is. */
const FOUNDATION_LAYER_MAX_W = { base: "642px", lg: "680px" };
/** Columns the renders take from lg, out of GRID_COLUMNS. */
const FOUNDATION_RENDER_SPAN = GRID_COLUMNS - FOUNDATION_COPY_SPAN;

/**
 * A render's width from lg, in terms of its row's width (a row's `100%`):
 * FOUNDATION_RENDER_SPAN columns and the gutters between them, capped at
 * the max. Lets a row work out its pull-up from its render's height.
 */
const FOUNDATION_RENDER_W = `min(${FOUNDATION_LAYER_MAX_W.lg}, ${colSpanWidth(
  FOUNDATION_RENDER_SPAN,
)})`;

/** A render's width on phones, where it fills its row up to the max. */
const FOUNDATION_RENDER_W_PHONE = `min(${FOUNDATION_LAYER_MAX_W.base}, 100%)`;

/**
 * Fades the `[data-row-fade]` parts of each `[data-row]` inside the list
 * by how far the row's centre has risen past the viewport's middle,
 * reaching 0 at `end` px from the top. Reduced motion leaves them shown.
 */
const useRowFade = (ref: React.RefObject<HTMLElement>, end: number) => {
  const reduced = usePrefersReducedMotion();
  const update = React.useCallback(() => {
    const section = ref.current;
    if (!section) return;
    const mid = window.innerHeight / 2;
    section.querySelectorAll<HTMLElement>("[data-row]").forEach((row) => {
      const box = row.getBoundingClientRect();
      const centre = box.top + box.height / 2;
      const t = Math.min(Math.max((mid - centre) / (mid - end), 0), 1);
      // Smoothstep, so the fade starts and finishes gently.
      const opacity = String(reduced ? 1 : 1 - t * t * (3 - 2 * t));
      // Let the lights gather intensity as each plane enters the reading area.
      const focus = Math.max(0, 1 - Math.abs(centre - mid) / mid);
      row.style.setProperty(
        "--layer-light",
        String(reduced ? 1 : 0.55 + 0.45 * focus),
      );
      row
        .querySelectorAll<HTMLElement>("[data-row-fade]")
        .forEach((part) => (part.style.opacity = opacity));
    });
  }, [ref, end, reduced]);
  React.useEffect(() => {
    if (reduced) update();
  }, [update, reduced]);
  useScrollFrame(reduced ? null : update);
};

/**
 * The unified data layer on ink. Each layer is one row: its
 * copy on the left and its render on the right, flush to the right edge.
 * From lg each row pulls up by 30% of its render's height, so the planes
 * stack on one another, the top layer in front. The row is exactly as tall
 * as its render, so the copy, centred in the row, sits level with the
 * plane's centre.
 */
export const FoundationSection: React.FC = () => {
  const layersRef = React.useRef<HTMLUListElement>(null);
  useRowFade(layersRef, NAV_H + 44);
  return (
    <Section
      bg={INK_BG}
      pb="calc(var(--site-gutter-y) - 40px)"
      isolation="isolate"
    >
      <Text
        as="h2"
        textStyle="d1"
        fontSize={{ base: "1.75rem", md: "2.25rem", lg: "2.75rem" }}
        lineHeight="1.1"
        color="white"
        textWrap="balance"
        textAlign="center"
        mb="gutterY"
      >
        The operating layer for enterprise AI
      </Text>
      <chakra.ul ref={layersRef}>
        {FOUNDATION_LAYERS.map((layer, i) => {
          const [w, h] = FOUNDATION_LAYER_SIZES[i];
          return (
            <Grid
              as="li"
              key={layer.title}
              data-row
              rowGap="24px"
              // Tablet stacks each layer's copy over its render; phones show
              // the renders alone, each tucked under the one above like on
              // desktop.
              pb={{ base: 0, md: "64px", lg: 0 }}
              mt={
                i === 0
                  ? undefined
                  : {
                      base: `calc(${FOUNDATION_RENDER_W_PHONE} * ${
                        (-h / w) * FOUNDATION_LAYER_OVERLAP
                      })`,
                      md: 0,
                      lg: `calc(${FOUNDATION_RENDER_W} * ${
                        (-h / w) * FOUNDATION_LAYER_OVERLAP
                      })`,
                    }
              }
            >
              {/* Text first in the source, so it reads above the render when
              stacked; from lg it takes the first seven columns and the render the rest. */}
              <GridCol
                // Hidden on phones.
                display={{ base: "none", md: "block" }}
                span={{ base: 16, md: 10, lg: FOUNDATION_COPY_SPAN }}
                start={{ lg: 1 }}
                gridRow={{ lg: 1 }}
                alignSelf="center"
                // The row's parts fade on their own rather than the row as a
                // whole, which would flatten the renders' stacking order.
                data-row-fade
              >
                <FoundationLayer {...layer} />
              </GridCol>
              <GridCol
                span={{ base: 16, lg: FOUNDATION_RENDER_SPAN }}
                start={{ lg: GRID_COLUMNS - FOUNDATION_RENDER_SPAN + 1 }}
                gridRow={{ lg: 1 }}
              >
                <Box
                  data-row-fade
                  aria-hidden
                  position="relative"
                  zIndex={FOUNDATION_LAYERS.length - i}
                  display="block"
                  w="full"
                  h="auto"
                  maxW={FOUNDATION_LAYER_MAX_W}
                  ml="auto"
                  aspectRatio={w / h}
                >
                  <Image
                    src={`${ART}foundation-layer-${i + 1}.webp`}
                    alt=""
                    w="full"
                    h="full"
                    filter="invert(1) contrast(0.72) sepia(0.45) hue-rotate(166deg) saturate(1.6) brightness(1.2)"
                    opacity={0.78}
                  />
                  <LayerLights layer={layer.title} />
                </Box>
              </GridCol>
            </Grid>
          );
        })}
      </chakra.ul>
      {/* Phones show the renders alone, stacked, so the layers' names and
          descriptions follow underneath as a list, top layer first. */}
      <Box
        as="ul"
        display={{ base: "flex", md: "none" }}
        flexDirection="column"
        gap="24px"
        mt="48px"
      >
        {FOUNDATION_LAYERS.map((layer) => (
          <Box as="li" key={layer.title}>
            <FoundationLayer {...layer} />
          </Box>
        ))}
      </Box>
    </Section>
  );
};
