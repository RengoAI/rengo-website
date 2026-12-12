import { Section } from "@/components/layout/section";
import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { easeInOut, lerp } from "@/components/site/canvas/canvas-utils";
import { drawLight, lightTint } from "@/components/site/canvas/luminous-dot";
import { useCanvasLoop } from "@/components/site/canvas/use-canvas-loop";
import { INK_BG, CONTACT_HREF, NAV_H } from "@/components/site/site-constants";
import { DARK_HERO_GRAIN } from "@/components/site/site-styles";
import { SolidCta } from "@/components/site/solid-cta";
import { Box, Text } from "@chakra-ui/react";
import React from "react";

const HEADLINE = "Accelerating enterprise transformation through AI";

// Give each point a permanent position on both surfaces. The Fibonacci
// distribution and equal-angle cube projection follow the brand-site hero.
const makeCloud = (count: number) =>
  Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const ring = Math.sqrt(1 - y * y);
    const angle = Math.PI * (3 - Math.sqrt(5)) * i;
    const x = ring * Math.cos(angle),
      z = ring * Math.sin(angle);
    const major = Math.max(Math.abs(x), Math.abs(y), Math.abs(z));
    const face = (n: number) => ((0.81 * 4) / Math.PI) * Math.atan(n / major);
    const normal = (n: number) => (Math.abs(n) === major ? Math.sign(n) : 0);
    return {
      x,
      y,
      z,
      cx: face(x),
      cy: face(y),
      cz: face(z),
      nx: normal(x),
      ny: normal(y),
      nz: normal(z),
      phase: Math.random() * 2 * Math.PI,
      delay: Math.random(),
      tint: lightTint(Math.random()),
      size: Math.random() ** 6,
      scatterX: Math.random() - 0.5,
      scatterY: Math.random() - 0.5,
    };
  });

const smooth = (n: number) => easeInOut(Math.min(1, Math.max(0, n)));

export const LandingHero: React.FC = () => {
  const cloud = React.useRef<ReturnType<typeof makeCloud>>([]);
  const time = React.useRef(0);
  const restart = React.useCallback(() => {
    time.current = 0;
  }, []);
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "r") restart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [restart]);

  const canvasRef = useCanvasLoop(({ ctx, w, h, dt, reduced }) => {
    // Size against the space between the nav and copy, including portrait screens.
    const radius = Math.min(w * 0.375, h * 0.61);
    const count = Math.min(5400, Math.max(1500, Math.round(radius * 11)));
    if (cloud.current.length !== count) cloud.current = makeCloud(count);
    time.current += dt;
    const t = reduced ? 3 : time.current;
    // Hold each form for four seconds and ease directly into the next.
    const cycle = t % 16;
    const cube = smooth((cycle - 4) / 4) - smooth((cycle - 12) / 4);
    // The tilted cube projects a higher corner than the sphere. Lower its
    // centre during the morph to keep the upper silhouettes level.
    const centerY = h * 0.54 + radius * (0.4 + 0.42 * cube);
    const turn = 0.26 + t * 0.054;
    const tilt = 0.34 + 0.06 * Math.sin(t * 0.27);
    const ct = Math.cos(turn),
      st = Math.sin(turn),
      cp = Math.cos(tilt),
      sp = Math.sin(tilt);
    const dotSize = Math.min(1.45, Math.max(0.8, radius / 290));
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const d of cloud.current) {
      const form = smooth((t - d.delay * 0.6) / 1.65);
      const x = lerp(d.x, d.cx, cube),
        y = lerp(d.y, d.cy, cube),
        z = lerp(d.z, d.cz, cube);
      const depth = z * ct - x * st;
      const front = depth * cp + y * sp;
      const perspective = 4.2 / (4.2 - front);
      const px = (x * ct + z * st) * perspective;
      const py = (y * cp - depth * sp) * perspective;
      const facing = lerp(
        front,
        (d.nz * ct - d.nx * st) * cp + d.ny * sp,
        cube,
      );
      const light = Math.max(
        0,
        Math.min(1, 0.48 - 0.48 * py - 0.22 * px + 0.2 * facing),
      );
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.6 + d.phase);
      const strength =
        (0.24 + 0.65 * light + 0.18 * d.size) *
        (0.2 + 0.8 * smooth((facing + 0.2) / 0.5));
      drawLight(
        ctx,
        w / 2 + lerp(d.scatterX * w, px * radius, form),
        lerp(h * (0.54 + 0.72 * d.scatterY), centerY + radius * py, form),
        dotSize * perspective * (0.65 + d.size * (0.36 + 0.38 * pulse)),
        d.tint,
        strength * lerp(0.36, 1, form),
      );
    }
    ctx.restore();
  });

  return (
    <Box
      as="section"
      data-nav-dark=""
      position="relative"
      overflow="hidden"
      minH="100svh"
      pt={`${NAV_H}px`}
      display="flex"
      flexDirection="column"
      bg={INK_BG}
      _before={DARK_HERO_GRAIN}
      onClick={restart}
      cursor="default"
    >
      <Box position="relative" flex="1" minH={{ base: "200px", lg: "280px" }}>
        <CanvasFill
          ref={canvasRef}
          css={{
            maskImage:
              "linear-gradient(transparent, black 8%, black 56%, transparent 100%)",
          }}
        />
      </Box>
      <Section
        as="div"
        rhythm="none"
        display="grid"
        gridTemplateColumns={{
          md: "repeat(8, minmax(0, 1fr))",
          lg: "repeat(12, minmax(0, 1fr))",
        }}
        columnGap="20px"
        rowGap="24px"
        alignItems="center"
        pt="24px"
        pb={{ base: "56px", lg: "94px" }}
        pointerEvents="none"
      >
        <Text
          as="h1"
          fontFamily="body"
          // Fit the longer headline into the branded site's five-column measure.
          fontSize={{
            base: "clamp(26px, calc(8.8vw - 3px), 36px)",
            lg: "min(51px, calc(3.8vw - 4px))",
          }}
          lineHeight={{ base: "38px", lg: "52px" }}
          fontWeight={300}
          letterSpacing={{ base: "-0.025em", lg: "-0.03em" }}
          color="white"
          gridColumn={{ md: "1 / span 6", lg: "1 / span 5" }}
        >
          {HEADLINE}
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
            textStyle="body.md"
            fontSize="18px"
            lineHeight="22px"
            letterSpacing="normal"
            color="white"
            w="full"
          >
            Rengo helps organizations realize the full{" "}
            <Box as="span" display="block">
              potential of AI
            </Box>
          </Text>
          <Box
            display="flex"
            pointerEvents="auto"
            // The CTA shouldn't restart the animation.
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            <SolidCta
              tone="light"
              h="24px"
              href={CONTACT_HREF}
              labelProps={{ gap: "8px" }}
            >
              Book a call
            </SolidCta>
          </Box>
        </Box>
      </Section>
    </Box>
  );
};
