import { grainLayer } from "@/components/site/canvas/grain";
import { CONTACT_HREF } from "@/components/site/site-constants";
import { useScrollFrame } from "@/shared/hooks/use-scroll-frame";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box, Text } from "@chakra-ui/react";
import { SolidCta } from "@/components/site/solid-cta";
import { useCallback, useEffect, useRef } from "react";
import { HeroPreview } from "./hero-preview";
import heroBandUrl from "./hero-band.svg?url";

const grain = grainLayer(7);

/**
 * The hero fills the viewport (100svh, 100vh where svh is unsupported); the
 * fixed nav lies over it. Below this it stops shrinking and the page
 * scrolls, so the copy never runs into the nav.
 */
const HERO_MIN_H = { base: "520px", lg: "560px" };

/** How much wider the band is at its largest; it mostly grows taller. */
const BAND_WIDEN = 0.15;
/** The band's largest size, as a multiple of its resting height (a cap). */
const BAND_PEAK = 2;
/** Smoothstep: a gentle start and a gentle arrival. */
const easeInOut = (x: number) => x * x * (3 - 2 * x);

/**
 * The return from the peak: a hard first fifth (45% of the way, slowing as
 * it goes) that hands over, at the same speed, to a steady linear glide for
 * the rest. Solved so position and slope meet at x = 0.2.
 */
const shrinkBack = (x: number) =>
  x < 0.2 ? 3.8125 * x - 7.8125 * x * x : 0.45 + 0.6875 * (x - 0.2);

/**
 * The loop, as the band's size (1 = rest) over time: grow, ease back 20%,
 * grow, ease back 10%, grow to `BAND_PEAK`, shrink back to rest, rest.
 */
const BAND_LOOP: { to: number; s: number; ease: (x: number) => number }[] = [
  { to: 1.5, s: 3.2, ease: easeInOut },
  { to: 1.5 * 0.8, s: 1.6, ease: easeInOut },
  { to: 1.8, s: 3.2, ease: easeInOut },
  { to: 1.8 * 0.9, s: 1.4, ease: easeInOut },
  { to: BAND_PEAK, s: 3.6, ease: easeInOut },
  { to: 1, s: 5, ease: shrinkBack },
  { to: 1, s: 2, ease: easeInOut },
];
const BAND_LOOP_S = BAND_LOOP.reduce((sum, k) => sum + k.s, 0);

/** The band's size `t` seconds into the loop. */
const bandSizeAt = (t: number) => {
  let from = 1;
  let at = t % BAND_LOOP_S;
  for (const k of BAND_LOOP) {
    if (at < k.s) return from + (k.to - from) * k.ease(at / k.s);
    at -= k.s;
    from = k.to;
  }
  return 1;
};

// Sample the existing growth curve once. The browser interpolates transforms
// between keyframes without re-painting the SVG filters on every frame.
const samples = Math.round(BAND_LOOP_S * 10);
const bandFrames = Array.from({ length: samples + 1 }, (_, i) => {
  const t = (i / samples) * BAND_LOOP_S;
  const size = bandSizeAt(t);
  const growth = (size - 1) / (BAND_PEAK - 1);
  const rest = 1 - Math.min(1, growth * 3);
  const phase = (2 * Math.PI * i) / samples;
  const x = 7 * rest * Math.sin(3 * phase);
  const y = 4 * rest * Math.sin(6 * phase);
  const width = 1 + BAND_WIDEN * growth;
  return {
    transform: `translate3d(${x}%, ${y}%, 0) scale(${width}, ${size})`,
    opacity: 1 - 0.055 * growth * (1 - Math.cos(4 * phase)),
  };
});

const LightBand = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  // Rasterize the soft light and grain at a fixed resolution, independent
  // of screen pixel density. The canvas stays unchanged for the entire loop.
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const image = new Image();
    image.onload = () => {
      canvas
        .getContext("2d")
        ?.drawImage(image, 0, 0, canvas.width, canvas.height);
    };
    image.src = heroBandUrl;
    return () => {
      image.onload = null;
    };
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest("section");
    if (!canvas || !hero || reduced) return;
    const loop = canvas.animate(bandFrames, {
      duration: BAND_LOOP_S * 1000,
      iterations: Infinity,
    });
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) loop.play();
      else loop.pause();
    });
    observer.observe(hero);
    return () => {
      observer.disconnect();
      loop.cancel();
    };
  }, [reduced]);

  return (
    <Box
      aria-hidden
      position="absolute"
      w={{ base: "1572px", md: "2306px", lg: "3133px" }}
      h={{ base: "277px", md: "347px", lg: "420px" }}
      left={{
        base: "calc(50% + 120px)",
        md: "calc(50% + 330px)",
        lg: "calc(50% + 522.5px)",
      }}
      top={{
        base: "calc(18% - 47.5px)",
        md: "calc(18% - 59.5px)",
        lg: "calc(41.46% - 210px)",
      }}
      transform="translateX(-50%)"
      mixBlendMode="lighten"
      pointerEvents="none"
    >
      <canvas
        ref={ref}
        width={3133}
        height={420}
        style={{ display: "block", width: "100%", height: "100%" }}
      />
    </Box>
  );
};

export const LandingHero = () => {
  const reduced = usePrefersReducedMotion();
  const content = useRef<HTMLDivElement>(null);
  const fade = useCallback(() => {
    const copy = content.current;
    const hero = copy?.parentElement;
    if (!copy || !hero) return;
    const { top, height } = hero.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -top / (height * 0.6)));
    copy.style.opacity = String(1 - progress);
    copy.style.transform = `translateY(${-40 * progress}px)`;
  }, []);
  useScrollFrame(reduced ? null : fade);

  useEffect(() => {
    const copy = content.current;
    if (!copy || reduced) return;
    const animations = Array.from(copy.children, (element, index) =>
      element.animate(
        [
          { opacity: 0, transform: "translateY(24px)" },
          { opacity: 1, transform: "none" },
        ],
        {
          delay: index === 0 ? 0 : 400,
          duration: 600,
          easing: "cubic-bezier(0.16,1,0.3,1)",
          fill: "backwards",
        },
      ),
    );
    return () => {
      animations.forEach((animation) => animation.cancel());
      copy.style.removeProperty("opacity");
      copy.style.removeProperty("transform");
    };
  }, [reduced]);

  return (
    <Box
      as="section"
      data-nav-dark=""
      position="relative"
      minH={HERO_MIN_H}
      h="100svh"
      overflow="hidden"
      isolation="isolate"
      bg="site.bg.hero"
      bgImage={grain}
      display="flex"
      flexDirection="column"
    >
      {import.meta.env.DEV ? (
        <HeroPreview>
          <LightBand />
        </HeroPreview>
      ) : (
        <LightBand />
      )}
      <Box
        ref={content}
        position="relative"
        mt="auto"
        pt="24px"
        pb={{ base: "56px", lg: "94px" }}
        px="gutter"
        display="grid"
        gridTemplateColumns={{
          md: "repeat(8, minmax(0, 1fr))",
          lg: "repeat(12, minmax(0, 1fr))",
        }}
        columnGap="20px"
        rowGap="24px"
        alignItems="center"
      >
        <Text
          as="h1"
          textStyle="site.hero"
          textWrap="balance"
          color="white"
          gridColumn={{ md: "1 / span 6", lg: "1 / span 7" }}
        >
          Accelerating enterprise transformation with AI
        </Text>
        <Box
          display="flex"
          flexDirection="column"
          gridColumn={{ md: "1 / span 6", lg: "8 / span 5" }}
          justifySelf={{ lg: "end" }}
          alignItems="flex-start"
          gap="16px"
        >
          <Text
            fontSize="16px"
            fontWeight={300}
            lineHeight="22px"
            color="white"
            maxW="257px"
          >
            Rengo helps organizations realize the full potential of AI
          </Text>
          <SolidCta tone="light" arrow="always" href={CONTACT_HREF}>
            Book a call
          </SolidCta>
        </Box>
      </Box>
    </Box>
  );
};
