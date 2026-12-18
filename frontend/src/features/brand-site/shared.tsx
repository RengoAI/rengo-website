import { rootRoute } from "@/app/app-routes";
import {
  Button,
  brandColor as c,
  brandFonts,
  brandSemantic,
  brandShadow,
  brandSpace,
  BrandTone,
  brandTypeScale,
  brandTypeStyle,
  responsiveType,
  Grid12,
  GridCol,
  sansWeight,
} from "@/brand-system";
import { CONTACT_HREF, NAV_H } from "@/components/site/site-constants";
import { RevealBlock } from "@/features/brand-site/reveal-box";
import { Box, BoxProps, chakra, Flex, Stack } from "@chakra-ui/react";
import React, { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";

/**
 * Pieces the brand-site pages share: mockup artwork, and the site nav and
 * footer every page uses. Everything is styled from brand primitives only.
 */

export const IMG = "/img/brand-site";

/**
 * Text with no recipe: the site theme's `Text` applies a body style by
 * default, which would override sizes these pages set on a parent.
 */
export const Text = chakra("p");

type Face = { fontFamily: string; fontWeight: number };

/** An inline SVG from a mockup at its own size, in the flow. */
export const Icon = ({ src }: { src: string }) => (
  <img src={src} alt="" style={{ display: "block", flexShrink: 0 }} />
);

/**
 * Whether `ref`'s top has reached the nav. With no `ref`, whether the page
 * has scrolled at all: pages with no hero read as scrolled from the start.
 */
const useReachedNav = (ref?: React.RefObject<HTMLElement | null>) => {
  const [reached, setReached] = useState(false);
  useEffect(() => {
    const update = () => {
      if (!ref) return setReached(window.scrollY > 0);
      const top = ref.current?.getBoundingClientRect().top;
      setReached(top !== undefined && top <= NAV_H);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);
  return reached;
};

/** A page's title: Header 1 from tablets up, Header 3 on phones. */
const PAGE_TITLE = responsiveType({ base: "h3", md: "h1" });

/**
 * A subpage hero's opening: space for the fixed nav, then the title (the
 * page's `<h1>`) and its lede, which fade in on load. `ledeW` is the lede's
 * width.
 */
export const HeroIntro = ({
  title,
  lede,
  ledeW,
}: {
  title: string;
  lede: string;
  ledeW: string;
}) => (
  <>
    <Box h={`${NAV_H}px`} flexShrink={0} />
    <Stack
      gap={brandSpace.gap.sm}
      w="full"
      pt={{ base: "72px", lg: "136px" }}
      pb={{ base: "48px", lg: "96px" }}
      px={brandSpace.margin}
    >
      <RevealBlock immediate>
        <Text as="h1" {...PAGE_TITLE} color={c.blue.ink}>
          {title}
        </Text>
      </RevealBlock>
      <RevealBlock immediate delay={0.3} w={ledeW} maxW="full">
        <Text {...brandTypeStyle("bodyMd")} color={c.blue.void}>
          {lede}
        </Text>
      </RevealBlock>
    </Stack>
  </>
);

/** Where the site's pages live; an entry with no page has no target. */
const SITE = {
  home: rootRoute({}).$,
  platform: rootRoute({}).platform({}).$,
  valueCreation: rootRoute({}).valueCreation({}).$,
  investorRelations: rootRoute({}).investorRelations({}).$,
  blog: rootRoute({}).blog({}).$,
  careers: rootRoute({}).careers({}).$,
  privacy: rootRoute({}).legal({}).privacyPolicy({}).$,
  terms: rootRoute({}).legal({}).termsOfService({}).$,
};

/** The product's sign-in, which "Log in" opens. */
const LOGIN_URL = "https://app.rengoai.com/";
export { CONTACT_HREF };

export const RouterLink = chakra(Link);
/** An outside link set like the nav's own. */
const SiteAnchor = chakra("a", { base: { _hover: { opacity: 0.75 } } });
const Svg = chakra("svg");
const TriggerButton = chakra("button");

type SiteLinkProps = BoxProps & {
  /** The page it opens; omit for an entry whose page does not exist yet. */
  to?: string;
  children: React.ReactNode;
  /** Runs when the link is followed (to close a menu). */
  onNavigate?: () => void;
};

const FOCUS_RING = { outline: "2px solid currentColor", outlineOffset: "3px" };

/**
 * A nav or footer entry: a client-side link when it has a page, otherwise a
 * visible, inert placeholder (a disabled link: not followed, not in the tab
 * order, but reachable by a menu's arrow keys).
 */
const SiteLink = ({ to, onNavigate, children, ...props }: SiteLinkProps) =>
  to ? (
    <RouterLink
      to={to}
      onClick={onNavigate}
      color="inherit"
      textDecoration="none"
      rounded="2px"
      _focusVisible={FOCUS_RING}
      {...(props as object)}
    >
      {children}
    </RouterLink>
  ) : (
    <Box
      as="a"
      role="link"
      aria-disabled="true"
      tabIndex={-1}
      cursor="default"
      rounded="2px"
      _focusVisible={FOCUS_RING}
      {...props}
    >
      {children}
    </Box>
  );

/** Two bars that cross into an X while the menu is open, in currentColor. */
const MenuButton = ({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) => (
  <Box
    as="button"
    aria-label={open ? "Close menu" : "Open menu"}
    aria-expanded={open}
    onClick={onClick}
    position="relative"
    boxSize="28px"
    flexShrink={0}
    cursor="pointer"
  >
    {[-4, 4].map((y, i) => (
      <Box
        key={y}
        position="absolute"
        left="5px"
        top="13px"
        w="18px"
        h="1.5px"
        bg="currentColor"
        transition="transform 200ms ease"
        transform={
          open ? `rotate(${i === 0 ? 45 : -45}deg)` : `translateY(${y}px)`
        }
      />
    ))}
  </Box>
);

const SOLUTIONS: { label: string; to?: string }[] = [
  { label: "Value Creation", to: SITE.valueCreation },
  { label: "Investor Relations", to: SITE.investorRelations },
];

const Chevron = ({ open }: { open: boolean }) => (
  <Svg
    aria-hidden
    viewBox="0 0 10 6"
    w="10px"
    h="6px"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    transition="transform 200ms ease"
    transform={open ? "rotate(180deg)" : undefined}
  >
    <path d="M1 1l4 4 4-4" />
  </Svg>
);

/**
 * The "Solutions" disclosure in the bar. Hover opens it for a mouse, a tap
 * toggles it on touch, and the keyboard has Enter and Space on the trigger,
 * Arrow Up and Down, Home and End to move between items, Escape to close and
 * return to the trigger, and Tab to leave. Its panel sets its own colors, so
 * it reads the same over a dark or a light hero.
 */
const SolutionsMenu = ({
  textProps,
}: {
  textProps: Face & {
    fontSize: string;
    lineHeight: string;
    transition?: string;
  };
}) => {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);
  const focusOnOpen = useRef<"first" | "last" | null>(null);
  const panelId = useId();

  const items = () =>
    Array.from(
      root.current?.querySelectorAll<HTMLElement>("[data-menu-item]") ?? [],
    );

  useEffect(() => {
    if (!open) return;
    const queued = focusOnOpen.current;
    focusOnOpen.current = null;
    if (queued) {
      const all = items();
      (queued === "first" ? all[0] : all[all.length - 1])?.focus();
    }
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const all = items();
    const at = all.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const down = e.key === "ArrowDown";
      if (!open) {
        focusOnOpen.current = down ? "first" : "last";
        setOpen(true);
      } else if (at === -1) {
        (down ? all[0] : all[all.length - 1])?.focus();
      } else {
        all[(at + (down ? 1 : -1) + all.length) % all.length]?.focus();
      }
    } else if (open && (e.key === "Home" || e.key === "End")) {
      e.preventDefault();
      (e.key === "Home" ? all[0] : all[all.length - 1])?.focus();
    }
  };

  return (
    <Box
      ref={root}
      position="relative"
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      <TriggerButton
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        display="flex"
        alignItems="center"
        gap="6px"
        cursor="pointer"
        rounded="2px"
        _focusVisible={FOCUS_RING}
        // A click while hovered keeps the menu open instead of toggling it shut.
        onClick={() => setOpen((o) => hovering.current || !o)}
        {...textProps}
      >
        Solutions
        <Chevron open={open} />
      </TriggerButton>
      {open && (
        <Box position="absolute" top="100%" left="-16px" pt="12px" zIndex={1}>
          <Stack
            as="ul"
            id={panelId}
            gap="0"
            m="0"
            p="8px"
            minW="220px"
            listStyleType="none"
            bg={c.neutral.paper}
            color={brandSemantic["primary-text"]}
            borderWidth="1px"
            borderColor={brandSemantic["hairline-divider"]}
            rounded="4px"
            boxShadow={brandShadow("0px 15px 35px -7px", 10)}
          >
            {SOLUTIONS.map(({ label, to }) => (
              <li key={label}>
                <SiteLink
                  to={to}
                  data-menu-item
                  onNavigate={() => setOpen(false)}
                  display="block"
                  px="12px"
                  py="8px"
                  rounded="4px"
                  whiteSpace="nowrap"
                  _hover={to ? { bg: c.gray[100] } : undefined}
                  {...brandTypeStyle("captionMd")}
                >
                  {label}
                </SiteLink>
              </li>
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
};

/**
 * The site nav, fixed to the top of the viewport. Over a dark hero it is
 * paper text on no background; over a light hero, void text. Once
 * `trigger` (the section after the hero) reaches it, it turns void on the
 * page's own background with a hairline under it.
 *
 * Below `md` the links and "Log in" fold into a menu under a toggle; the
 * logo and "Book a call" stay in the bar. An open menu reads as scrolled.
 */
export const SiteNav = ({
  hero,
  trigger,
}: {
  hero: "dark" | "light";
  /** The section whose top flips the nav to its scrolled look. */
  trigger?: React.RefObject<HTMLElement | null>;
}) => {
  const reached = useReachedNav(trigger);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const scrolled = reached || open;
  const dark = scrolled || hero === "light";

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const closeWide = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", close);
    window.addEventListener("resize", closeWide);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("resize", closeWide);
    };
  }, [open]);

  // Paper links over a dark hero are Geist 350, void ones 400.
  const tone: BrandTone = dark ? "light" : "dark";
  const link = {
    ...brandTypeStyle("captionMd", tone),
    transition: "font-weight 200ms ease",
  };
  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      w="full"
      zIndex={10}
      color={dark ? c.blue.void : c.neutral.paper}
      transition="color 200ms ease"
      // Once scrolled, the page shows through a frosted pane of its own
      // paper (84%, blurred), with no rule under it.
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
        backdropFilter: "blur(10px)",
        bg: `color-mix(in srgb, ${c.neutral.paper} 84%, transparent)`,
        opacity: scrolled ? 1 : 0,
        transition: "opacity 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        _motionReduce: { transition: "none" },
      }}
    >
      <Flex
        h={`${NAV_H}px`}
        align="center"
        justify="space-between"
        gap="16px"
        px={brandSpace.margin}
        py="24px"
      >
        <Box flex={{ md: "1" }}>
          <SiteLink
            to={SITE.home}
            aria-label="Rengo home"
            fontFamily={brandFonts.logo}
            fontSize="26px"
            lineHeight="1"
            letterSpacing="-0.52px"
          >
            rengo
          </SiteLink>
        </Box>
        <Flex
          gap="40px"
          align="center"
          display={{ base: "none", md: "flex" }}
          {...link}
        >
          <SiteLink to={SITE.platform}>Platform</SiteLink>
          <SolutionsMenu textProps={link} />
          <SiteLink to={SITE.careers}>Careers</SiteLink>
        </Flex>
        <Flex
          gap={{ base: "12px", md: "24px" }}
          align="center"
          justify="flex-end"
          flex={{ md: "1" }}
        >
          <SiteAnchor
            href={LOGIN_URL}
            display={{ base: "none", md: "block" }}
            {...link}
          >
            Log in
          </SiteAnchor>
          <Button
            variant={dark ? "primary" : "secondary"}
            size="sm"
            href={CONTACT_HREF}
          >
            Book a call
          </Button>
          <Box display={{ base: "block", md: "none" }}>
            <MenuButton open={open} onClick={() => setOpen((o) => !o)} />
          </Box>
        </Flex>
      </Flex>
      {open && (
        <Stack
          display={{ base: "flex", md: "none" }}
          gap="0"
          px={brandSpace.margin}
          pb="24px"
          {...brandTypeStyle("bodyLg")}
        >
          <SiteLink
            to={SITE.platform}
            onNavigate={() => setOpen(false)}
            py="14px"
            borderTopWidth="1px"
            borderColor={brandSemantic["hairline-divider"]}
          >
            Platform
          </SiteLink>
          <Stack
            role="group"
            aria-labelledby={`${menuId}-solutions`}
            gap="0"
            py="14px"
            borderTopWidth="1px"
            borderColor={brandSemantic["hairline-divider"]}
          >
            <Text id={`${menuId}-solutions`}>Solutions</Text>
            {SOLUTIONS.map(({ label, to }) => (
              <SiteLink
                key={label}
                to={to}
                onNavigate={() => setOpen(false)}
                pl="16px"
                pt="10px"
                {...brandTypeStyle("bodyMd")}
              >
                {label}
              </SiteLink>
            ))}
          </Stack>
          <SiteLink
            to={SITE.careers}
            onNavigate={() => setOpen(false)}
            py="14px"
            borderTopWidth="1px"
            borderColor={brandSemantic["hairline-divider"]}
          >
            Careers
          </SiteLink>
          <SiteAnchor
            href={LOGIN_URL}
            py="14px"
            borderTopWidth="1px"
            borderColor={brandSemantic["hairline-divider"]}
          >
            Log in
          </SiteAnchor>
        </Stack>
      )}
    </Box>
  );
};

type FooterColumn = {
  heading: string;
  links: { label: string; to: string }[];
};

/** The footer's columns: live pages only. */
const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "About us",
    links: [
      { label: "Data intelligence platform", to: SITE.platform },
      { label: "Blog", to: SITE.blog },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Careers", to: SITE.careers },
      { label: "Privacy Policy", to: SITE.privacy },
      { label: "Terms & Conditions", to: SITE.terms },
    ],
  },
];

/** The light footer's ground, which the closing band above it fades into. */
export const FOOTER_LIGHT_BG = c.gray[25];

/**
 * The footer's two tones: `light` (every page's, on gray 25) and `dark`
 * (the brand-system and styleguide previews', on noir). Colors are tokens
 * only.
 */
const FOOTER_TONES = {
  dark: {
    bg: c.neutral.noir,
    border: "transparent",
    logo: c.neutral.paper,
    tagline: c.neutral.slate,
    heading: c.gray[400],
    link: c.neutral.paper,
    rule: c.night[750],
    copyright: c.neutral.slate,
    button: "secondary" as const,
    type: "dark" as BrandTone,
  },
  light: {
    bg: FOOTER_LIGHT_BG,
    border: brandSemantic["hairline-divider"],
    logo: brandSemantic["primary-text"],
    tagline: brandSemantic["secondary-text"],
    heading: c.gray[300],
    link: brandSemantic["primary-text"],
    rule: brandSemantic["hairline-divider"],
    copyright: brandSemantic["tertiary-text"],
    button: "primary" as const,
    type: "light" as BrandTone,
  },
};
export type FooterTone = keyof typeof FOOTER_TONES;

const Copyright = ({
  color = brandSemantic["tertiary-text"],
  ...props
}: BoxProps & { color?: string }) => (
  <Box {...props}>
    <Text {...brandTypeStyle("captionXs")} color={color}>
      © 2026 Rengo AI, Inc. All rights reserved.
    </Text>
  </Box>
);

/**
 * The link columns sit in the footer's centre and at its right: from these
 * tablet (of 8) and desktop (of 12) columns, two and three columns each.
 */
const COLUMN_STARTS = { md: [5, 7], lg: [7, 10] };

/**
 * The site footer (Figma 505:6551), on the brand grid. From `lg` up: the
 * brand block on columns 1–3 with the copyright at its foot, and the two
 * link columns on 7–9 and 10–12, each with a hairline on its left edge and
 * stopping a copyright line short of the block. On tablets the brand block
 * and the link columns share a row, the links on 5–6 and 7–8. On phones the
 * brand block takes a row with its button beside it, then the link columns
 * side by side, then the copyright.
 */
export const SiteFooter = ({ tone = "dark" }: { tone?: FooterTone }) => {
  const t = FOOTER_TONES[tone];
  const copyrightH = `${brandTypeScale.captionXs.lineHeight}px`;
  return (
    <Box
      bg={t.bg}
      borderTopWidth={tone === "light" ? "1px" : "0"}
      borderColor={t.border}
      px={brandSpace.margin}
      pt={{ base: "32px", lg: "40px" }}
      pb={{ base: "32px", lg: "20px" }}
    >
      <Grid12
        h={{ lg: "239px" }}
        rowGap={{ base: "24px", md: "0" }}
        alignItems="stretch"
      >
        <GridCol span={{ base: "full", md: 2, lg: 3 }}>
          <Stack h={{ md: "full" }} justify="space-between" align="flex-start">
            <Stack
              direction={{ base: "row", md: "column" }}
              gap="16px"
              justify={{ base: "space-between", md: "flex-start" }}
              align="flex-start"
              w={{ base: "full", md: "auto" }}
            >
              <Stack gap="16px">
                <SiteLink
                  to={SITE.home}
                  aria-label="Rengo home"
                  // The nav's wordmark face, a size up.
                  fontFamily={brandFonts.logo}
                  fontWeight="400"
                  fontSize="32px"
                  lineHeight="1"
                  letterSpacing="-0.64px"
                  color={t.logo}
                >
                  rengo
                </SiteLink>
                <Text
                  {...brandTypeStyle("captionSm", t.type)}
                  color={t.tagline}
                  maxW="163px"
                >
                  Data intelligence platform and applied AI services
                </Text>
              </Stack>
              <Button variant={t.button} size="sm" href={CONTACT_HREF}>
                Book a call
              </Button>
            </Stack>
            <Copyright
              color={t.copyright}
              display={{ base: "none", md: "block" }}
            />
          </Stack>
        </GridCol>
        {FOOTER_COLUMNS.map(({ heading, links }, i) => (
          <GridCol
            key={heading}
            start={{ md: COLUMN_STARTS.md[i], lg: COLUMN_STARTS.lg[i] }}
            span={{ base: 2, lg: 3 }}
            mb={{ lg: copyrightH }}
          >
            <Stack
              h="full"
              gap={{ base: "16px", md: "12px", lg: "0" }}
              justify="space-between"
              px="12px"
              pb="8px"
              borderLeftWidth="1px"
              borderColor={t.rule}
            >
              <Stack gap={{ base: "12px", lg: "20px" }}>
                <Text
                  {...brandTypeStyle("captionSm", t.type)}
                  // Caption SM in Light, as the design's column heads.
                  fontWeight={sansWeight(300, t.type)}
                  color={t.heading}
                >
                  {heading}
                </Text>
                <Stack
                  gap="8px"
                  {...brandTypeStyle("bodySm", t.type)}
                  color={t.link}
                >
                  {links.map(({ label, to }) => (
                    <SiteLink
                      key={label}
                      to={to}
                      whiteSpace={{ lg: "nowrap" }}
                      _hover={{ opacity: 0.75 }}
                    >
                      {label}
                    </SiteLink>
                  ))}
                </Stack>
              </Stack>
              <Box boxSize="4px" bg={t.rule} />
            </Stack>
          </GridCol>
        ))}
        <GridCol
          span="full"
          display={{ base: "flex", md: "none" }}
          alignItems="flex-end"
        >
          <Copyright color={t.copyright} />
        </GridCol>
      </Grid12>
    </Box>
  );
};
