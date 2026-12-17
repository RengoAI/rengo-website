import { rootRoute } from "@/app/app-routes";
import { NAV_H } from "@/components/site/site-constants";
import {
  BrandText,
  brandColor as c,
  brandSemantic,
  brandSpace,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { responsiveType } from "@/features/landing/landing-type";
import { duration, ease, Reveal, useMotionEnabled } from "@/motion";
import { Box, chakra, Flex, Stack, Text } from "@chakra-ui/react";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";

const Img = chakra("img");

/** The second entry's opacity while the first is still on screen. */
const WAITING_OPACITY = 0.15;

/** Where the pinned title sits: 72px under the nav. */
const STICKY_TOP = NAV_H + 72;

/**
 * True once `amount` of `ref`'s element (0–1) has scrolled up past a line
 * `top` px from the viewport's top, and false again when it comes back.
 * Before the element first arrives it is below the viewport, which does not
 * count as past.
 */
const useScrolledPast = (
  ref: React.RefObject<HTMLElement | null>,
  { top, amount }: { top: number; amount: number },
) => {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setPast(
          entry.boundingClientRect.top < (entry.rootBounds?.top ?? top) &&
            entry.intersectionRatio <= 1 - amount,
        ),
      {
        rootMargin: `-${top}px 0px 0px 0px`,
        threshold: [0, 1 - amount, 1],
      },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, top, amount]);
  return past;
};

/** Keeps the focus ring on an entry's link clear of its picture. */
const FocusRing = ({ children }: { children: ReactNode }) => (
  <Box
    css={{
      "& a:focus-visible": {
        outline: `2px solid ${brandSemantic["link-button"]}`,
        outlineOffset: "4px",
      },
    }}
  >
    {children}
  </Box>
);

const offerings = [
  {
    title: "Data intelligence platform",
    description:
      "A secure foundation that brings every source of data together.",
    hash: "",
    image: "/img/rebrand/home/tech-platform.webp",
  },
  {
    title: "Applied AI services",
    description: "Hands-on expertise from strategy through deployment.",
    hash: "#how-we-work",
    image: "/img/rebrand/home/tech-applied-ai.webp",
  },
];

/**
 * An entry: its picture at 662 × 414, then the title over a caption line,
 * with an arrow at the right. The whole entry is the link.
 */
const Offering = ({
  offering: { title, description, hash, image },
}: {
  offering: (typeof offerings)[number];
}) => (
  <Link
    to={{ pathname: rootRoute({}).platform({}).$, hash }}
    style={{ display: "block", borderRadius: "4px" }}
  >
    <Stack gap={brandSpace.gap.lg} role="group">
      <Img
        src={image}
        alt=""
        loading="lazy"
        w="full"
        aspectRatio="662 / 414"
        objectFit="cover"
        borderRadius="4px"
      />
      <Flex align="flex-start" justify="space-between" gap="20px">
        <Stack gap="10px">
          <BrandText as="h3" variant="h4" tone="dark" color={c.neutral.paper}>
            {title}
          </BrandText>
          <BrandText variant="bodySm" tone="dark" color={c.blue.mist}>
            {description}
          </BrandText>
        </Stack>
        {/* Geist sets "-->" as a long arrow, as in the footer. */}
        <BrandText
          aria-hidden
          variant="h4"
          tone="dark"
          color={c.neutral.paper}
          // Tracking turns ligatures off; the arrow needs them.
          letterSpacing="0"
          flexShrink={0}
          transition="transform 0.2s ease"
          _groupHover={{ transform: "translateX(4px)" }}
        >
          {"-->"}
        </BrandText>
      </Flex>
    </Stack>
  </Link>
);

/**
 * The platform and the services: the title on the left, the two entries
 * stacked on the right, on ink. On desktop the title holds under the nav while the entries
 * scroll past, and fades out once it reaches the section's last 30%. The
 * first entry rises in as it arrives; the second waits, dimmed, until the
 * first is half gone under the nav, then fades out in the section's last 10%.
 */
export const WhatWeDoSection = () => {
  const motionOn = useMotionEnabled();
  const firstRef = useRef<HTMLDivElement>(null);
  const endZoneRef = useRef<HTMLDivElement>(null);
  const lastZoneRef = useRef<HTMLDivElement>(null);
  const firstHalfGone = useScrolledPast(firstRef, {
    top: NAV_H,
    amount: 0.5,
  });
  // The title has reached the section's last 30% once that line passes it.
  const titleInEndZone = useScrolledPast(endZoneRef, {
    top: STICKY_TOP,
    amount: 1,
  });
  // The second entry leaves once the section's last 10% reaches that line.
  const inLastZone = useScrolledPast(lastZoneRef, {
    top: STICKY_TOP,
    amount: 1,
  });
  const secondShown = firstHalfGone && !inLastZone;
  const fade = motionOn
    ? { duration: duration.base, ease: ease.out }
    : { duration: 0 };
  const [first, second] = offerings;
  return (
    <Section name="offerings" bg={c.blue.ink} position="relative">
      <Box
        ref={endZoneRef}
        aria-hidden
        position="absolute"
        top="70%"
        left="0"
        h="1px"
        w="1px"
        pointerEvents="none"
      />
      <Box
        ref={lastZoneRef}
        aria-hidden
        position="absolute"
        top="90%"
        left="0"
        h="1px"
        w="1px"
        pointerEvents="none"
      />
      <Grid12 rowGap={brandSpace.gap.lg}>
        <GridCol span={{ base: "full", lg: 5 }}>
          <Box
            // The column stretches to the row, so the title has the section's
            // height to stick through.
            position={{ lg: "sticky" }}
            top={{ lg: `${STICKY_TOP}px` }}
          >
            <motion.div
              initial={false}
              animate={{
                opacity: titleInEndZone ? 0 : 1,
                y: titleInEndZone && motionOn ? -24 : 0,
              }}
              transition={fade}
            >
              <Text
                as="h2"
                {...responsiveType({ base: "h3", md: "h2" }, "dark")}
                color={c.neutral.paper}
                maxW="7.5em"
              >
                Our technology and expertise
              </Text>
            </motion.div>
          </Box>
        </GridCol>
        <GridCol start={{ base: 1, lg: 7 }} span={{ base: "full", lg: 6 }}>
          <Stack gap={{ base: "48px", md: "64px" }}>
            <Reveal distance={64}>
              <FocusRing>
                <div ref={firstRef}>
                  <Offering offering={first} />
                </div>
              </FocusRing>
            </Reveal>
            <motion.div
              initial={false}
              animate={{
                opacity: secondShown ? 1 : inLastZone ? 0 : WAITING_OPACITY,
                y: !motionOn || secondShown ? 0 : inLastZone ? -24 : 32,
              }}
              transition={fade}
            >
              <FocusRing>
                <Offering offering={second} />
              </FocusRing>
            </motion.div>
          </Stack>
        </GridCol>
      </Grid12>
    </Section>
  );
};
