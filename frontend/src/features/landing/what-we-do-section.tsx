import { rootRoute } from "@/app/app-routes";
import { NAV_H } from "@/components/site/site-constants";
import {
  BrandText,
  brandColor as c,
  brandElevation,
  brandShadow,
  brandSemantic,
  brandSpace,
  Grid12,
  GridCol,
  responsiveType,
  Section,
} from "@/brand-system";
import { duration, ease, Reveal, useMotionEnabled } from "@/motion";
import { Box, chakra, Flex, Stack, Text } from "@chakra-ui/react";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";

const Img = chakra("img");

/** The second entry's opacity while the first is still on screen. */
const WAITING_OPACITY = 0.15;

/**
 * Where the pinned title sits: centred on the viewport's midpoint. Returns
 * the ref for the title box and its top offset in px (the midpoint less half
 * the title's height), kept current as the window or the title resizes.
 */
const useMidpointTop = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(NAV_H + 72);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setTop(Math.round(window.innerHeight / 2 - el.offsetHeight / 2));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);
  return { ref, top };
};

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

/**
 * True once `amount` of `ref`'s element (0–1) is in view below the nav, and
 * stays true while it is above that (scrolled on past); false again only
 * when it drops back below `amount` from underneath.
 */
const useArrived = (
  ref: React.RefObject<HTMLElement | null>,
  amount: number,
) => {
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setArrived(
          entry.intersectionRatio >= amount ||
            entry.boundingClientRect.top < (entry.rootBounds?.top ?? NAV_H),
        ),
      { rootMargin: `-${NAV_H}px 0px 0px 0px`, threshold: [0, amount, 1] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, amount]);
  return arrived;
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
    image: "/img/rebrand/home/data-intelligence-platform-thumbnail.webp",
    arrow: true,
    lift: true,
  },
  {
    title: "Applied AI services",
    description: "Hands-on expertise from strategy through deployment.",
    hash: "#how-we-work",
    image: "/img/rebrand/home/tech-applied-ai.webp",
    arrow: false,
    lift: false,
  },
];

/**
 * The cards' arrow (the brand "Arrow Icon"): a 29 × 28 stroke pointing up and
 * right, in `currentColor`.
 */
const ArrowIcon = () => (
  <svg width="29" height="28" viewBox="0 0 29 28" fill="none" aria-hidden>
    <path d="M9 6H24V20" stroke="currentColor" strokeWidth="1.5" />
    <path d="M6 23.75L24 5.75" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/** How long a hovered card takes to show its arrow and brighten its title. */
const CARD_HOVER = "0.35s ease";
/**
 * A lifted card's hover shadow: the floating elevation's geometry, deep enough
 * to read on the ink band (the light-surface 16% all but vanishes there).
 */
const CARD_LIFT = brandShadow("0px 40px 80px -20px", 60);
/** A card's hover state: the pointer over its link, or keyboard focus on it. */
const CARD_ACTIVE = "a:hover &, a:focus-visible &";

/**
 * An entry: its picture at 662 × 414, then the title over a caption line.
 * The title is white; hovered, it turns the link colour, the arrow (if the
 * entry has one) fades in beside it in the same colour, and a lifted
 * picture casts a drop shadow. The whole entry is the link.
 */
const Offering = ({
  offering: { title, description, hash, image, arrow, lift },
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
        boxShadow={brandElevation.none}
        transition="box-shadow 0.35s ease-in-out"
        css={lift ? { [CARD_ACTIVE]: { boxShadow: CARD_LIFT } } : undefined}
      />
      <Stack gap="10px">
        <Flex
          align="center"
          gap="12px"
          color={c.neutral.white}
          transition={`color ${CARD_HOVER}`}
          css={{ [CARD_ACTIVE]: { color: brandSemantic["link-button"] } }}
        >
          <BrandText as="h3" variant="h4" tone="dark" color="inherit">
            {title}
          </BrandText>
          {arrow && (
            // In the title's colour; shown only on hover, nudging in the way
            // it points.
            <Box
              flexShrink={0}
              opacity={0}
              transform="translate(-3px, 3px)"
              transition={`opacity ${CARD_HOVER}, transform ${CARD_HOVER}`}
              css={{
                [CARD_ACTIVE]: { opacity: 1, transform: "translate(0, 0)" },
              }}
            >
              <ArrowIcon />
            </Box>
          )}
        </Flex>
        {/* Muted under the white title: dusk, 5.4:1 on the ink band. */}
        <BrandText variant="bodySm" tone="dark" color={c.blue.dusk}>
          {description}
        </BrandText>
      </Stack>
    </Stack>
  </Link>
);

/**
 * The platform and the services: the title on the left, the two entries
 * stacked on the right, on ink. On desktop the title holds at the viewport's midpoint while the entries
 * scroll past, and fades out once it reaches the section's last 30%. The
 * first entry rises in as it arrives. The second waits, dimmed, and takes
 * over once half of it is in view: the first eases out as it eases in, and
 * back the other way on the way up. It fades out in the section's last 10%.
 */
export const WhatWeDoSection = () => {
  const motionOn = useMotionEnabled();
  const secondRef = useRef<HTMLDivElement>(null);
  const endZoneRef = useRef<HTMLDivElement>(null);
  const lastZoneRef = useRef<HTMLDivElement>(null);
  const handedOver = useArrived(secondRef, 0.5);
  // The title has reached the section's last 30% once that line passes it.
  const { ref: titleRef, top: stickyTop } = useMidpointTop();
  const titleInEndZone = useScrolledPast(endZoneRef, {
    top: stickyTop,
    amount: 1,
  });
  // The second entry leaves once the section's last 10% reaches that line.
  const inLastZone = useScrolledPast(lastZoneRef, {
    top: stickyTop,
    amount: 1,
  });
  const secondShown = handedOver && !inLastZone;
  const fade = motionOn
    ? { duration: duration.base, ease: ease.out }
    : { duration: 0 };
  // The handover between the entries eases in and out both ways.
  const handover = motionOn
    ? { duration: duration.base, ease: ease.inOut }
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
        <GridCol span={{ base: "full", lg: 4 }}>
          <Box
            // The column stretches to the row, so the title has the section's
            // height to stick through.
            position={{ lg: "sticky" }}
            top={{ lg: `${stickyTop}px` }}
            ref={titleRef}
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
                {...responsiveType({ base: "d3", md: "d2" }, "dark")}
                color={c.neutral.paper}
                maxW="7.5em"
              >
                Our technology and expertise
              </Text>
            </motion.div>
          </Box>
        </GridCol>
        <GridCol start={{ base: 1, lg: 5 }} span={{ base: "full", lg: 8 }}>
          <Stack gap={{ base: "48px", md: "64px" }}>
            <Reveal distance={64}>
              <motion.div
                initial={false}
                animate={{
                  opacity: handedOver ? 0 : 1,
                  y: handedOver && motionOn ? -32 : 0,
                }}
                transition={handover}
                style={{ pointerEvents: handedOver ? "none" : undefined }}
              >
                <FocusRing>
                  <Offering offering={first} />
                </FocusRing>
              </motion.div>
            </Reveal>
            <motion.div
              initial={false}
              animate={{
                opacity: secondShown ? 1 : inLastZone ? 0 : WAITING_OPACITY,
                y: !motionOn || secondShown ? 0 : inLastZone ? -24 : 32,
              }}
              transition={inLastZone ? fade : handover}
            >
              <FocusRing>
                <div ref={secondRef}>
                  <Offering offering={second} />
                </div>
              </FocusRing>
            </motion.div>
          </Stack>
        </GridCol>
      </Grid12>
    </Section>
  );
};
