import {
  BrandPage,
  brandColor as c,
  BrandText,
  brandSpace,
} from "@/brand-system";
import { useMotionEnabled } from "@/motion";
import { SiteNav } from "@/features/brand-site/shared";
import { Box, chakra, Flex, Stack, useBreakpointValue } from "@chakra-ui/react";
import { type KeyboardEvent, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { type EngineStats, type Focus } from "./engine";
import { HeroContent } from "./hero-content";
import { particlePalette, stageBackgroundCss } from "./palette";
import { ParticleStage } from "./particle-stage";
import { particleVersions } from "./versions";

const SPEEDS = [0.5, 1, 2] as const;

const LabButton = chakra("button", {
  base: {
    fontSize: "13px",
    lineHeight: "20px",
    fontWeight: 500,
    px: "12px",
    py: "6px",
    rounded: "full",
    borderWidth: "1px",
    cursor: "pointer",
    transition: "background 0.2s, color 0.2s, border-color 0.2s",
    _focusVisible: { outline: "2px solid", outlineOffset: "2px" },
  },
});

/**
 * Where the graphic sits under the hero copy. Side by side (lg), it sits
 * smaller between the title and the description; stacked, it sits below them.
 */
const FOCUS: Record<"side" | "stacked", Focus> = {
  side: { x: 0.5, y: 0.48, scale: 0.68 },
  stacked: { x: 0.5, y: 0.73, scale: 1 },
};

/**
 * A gentle veil behind the copy: the stage's own background laid over the
 * dots and faded out with a mask, so it blends into a flat grey and a
 * gradient alike.
 */
const scrimMask = (strength = 1) => {
  const veil = (pct: number) =>
    `rgba(0, 0, 0, ${Math.min(1, (pct / 100) * strength)})`;
  return {
    base: `linear-gradient(180deg, ${veil(70)} 0%, ${veil(45)} 40%, transparent 58%)`,
    lg: `linear-gradient(90deg, ${veil(60)} 0%, transparent 30%, transparent 68%, ${veil(60)} 100%)`,
  };
};

const pill = (active: boolean) => ({
  bg: active ? c.neutral.paper : "transparent",
  color: active ? c.gray[900] : c.neutral.paper,
  borderColor: active ? c.neutral.paper : c.night[600],
  _hover: active ? {} : { borderColor: c.neutral.slate },
});

/**
 * Prototype page for the hero particle graphics, at /motion-graphics-lab.
 * Tabs come from `particleVersions`; `?v=<id>` deep-links one. Not linked
 * from the site.
 */
export const MotionGraphicsLabPage = () => {
  const [params, setParams] = useSearchParams();
  const index = Math.max(
    0,
    particleVersions.findIndex((v) => v.id === params.get("v")),
  );
  const version = particleVersions[index];
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [stats, setStats] = useState<EngineStats | null>(null);
  const enabled = useMotionEnabled();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    setParams({ v: particleVersions[i].id }, { replace: true });
    if (focus) tabs.current[i]?.focus();
  };
  const onTabKey = (e: KeyboardEvent) => {
    const last = particleVersions.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next, true);
  };
  const layout = useBreakpointValue({ base: "stacked", lg: "side" } as const);
  const focus = FOCUS[layout ?? "side"];
  const framing = useMemo(() => ({ wide: focus, narrow: focus }), [focus]);
  const afterHero = useRef<HTMLDivElement>(null);
  const stageBg = stageBackgroundCss(particlePalette, version.background);

  return (
    <BrandPage bg={particlePalette.background} color={c.neutral.paper}>
      <SiteNav hero="dark" trigger={afterHero} />
      <Box
        data-motion="particle-hero"
        data-stats={stats ? JSON.stringify(stats) : undefined}
        position="relative"
        w="full"
        h={{ base: "800px", md: "760px", lg: "847px" }}
        overflow="hidden"
        bg={stageBg}
      >
        <ParticleStage
          version={version}
          playing={playing}
          speed={speed}
          framing={framing}
          onStats={setStats}
        />
        <Box
          aria-hidden
          position="absolute"
          inset="0"
          pointerEvents="none"
          bg={stageBg}
          maskImage={scrimMask(version.veil)}
        />
        <HeroContent />
      </Box>

      <Stack
        ref={afterHero}
        gap="24px"
        px={brandSpace.margin}
        py="32px"
        borderTopWidth="1px"
        borderColor={c.night[750]}
      >
        <Flex
          role="tablist"
          aria-label="Prototype versions"
          gap="8px"
          wrap="wrap"
        >
          {particleVersions.map((v, i) => (
            <LabButton
              key={v.id}
              ref={(el: HTMLButtonElement | null) => {
                tabs.current[i] = el;
              }}
              id={`tab-${v.id}`}
              role="tab"
              aria-selected={i === index}
              aria-controls="particle-panel"
              tabIndex={i === index ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={onTabKey}
              {...pill(i === index)}
            >
              v{i + 1} · {v.label}
            </LabButton>
          ))}
        </Flex>

        <Stack
          id="particle-panel"
          role="tabpanel"
          aria-labelledby={`tab-${version.id}`}
          gap="20px"
        >
          <BrandText
            variant="bodyMd"
            color={c.neutral.paper}
            w="560px"
            maxW="full"
          >
            {version.description}
          </BrandText>

          <Flex gap="8px" wrap="wrap" align="center">
            <LabButton
              onClick={() => setPlaying((p) => !p)}
              disabled={!enabled}
              aria-pressed={!playing}
              {...pill(false)}
            >
              {playing ? "Pause" : "Play"}
            </LabButton>
            <Flex role="group" aria-label="Speed" gap="4px">
              {SPEEDS.map((s) => (
                <LabButton
                  key={s}
                  onClick={() => setSpeed(s)}
                  aria-pressed={speed === s}
                  disabled={!enabled}
                  {...pill(speed === s)}
                >
                  {s}×
                </LabButton>
              ))}
            </Flex>
            <BrandText
              variant="captionMd"
              color={c.neutral.slate}
              ml={{ md: "auto" }}
            >
              {!enabled
                ? "Reduced motion: still frame"
                : stats
                  ? `${stats.dots} dots · ${stats.fps.toFixed(0)} fps · ${stats.frameMs.toFixed(1)} ms/frame`
                  : ""}
            </BrandText>
          </Flex>
        </Stack>
      </Stack>
    </BrandPage>
  );
};
