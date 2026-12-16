import { rootRoute } from "@/app/app-routes";
import {
  Button,
  brandColor as c,
  brandFonts,
  brandSemantic,
  brandShadow,
  brandSpace,
  BrandTone,
  brandTypeStyle,
  Grid12,
  GridCol,
  sansWeight,
} from "@/brand-system";
import { CONTACT_HREF } from "@/components/site/site-constants";
import { RevealBlock } from "@/features/brand-site/reveal-box";
import { Box, BoxProps, chakra, Flex, Stack } from "@chakra-ui/react";
import React, { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";

/**
 * Pieces the brand-site mockups share: font faces,
 * mockup artwork, and the site nav and footer every page uses.
 * Everything is styled from brand primitives only.
 */

export const IMG = "/img/brand-site";

/**
 * Text with no recipe: the site theme's `Text` applies a body style by
 * default, which would override sizes these pages set on a parent.
 */
export const Text = chakra("p");

type Face = { fontFamily: string; fontWeight: number };

/** GT Canon at a weight: 300 Light, 400 Regular, 500 Medium (no file yet). */
export const canon = (fontWeight: number): Face => ({
  fontFamily: brandFonts.display,
  fontWeight,
});
/** Geist at a weight; on a dark tone it is 350 (`sansWeight`). */
export const geist = (fontWeight = 400, tone: BrandTone = "light"): Face => ({
  fontFamily: brandFonts.sans,
  fontWeight: sansWeight(fontWeight, tone),
});

/** An SVG from a mockup at its own size, placed as the mockup places it. */
export const Art = ({ src, ...props }: BoxProps & { src: string }) => (
  <Box position="absolute" pointerEvents="none" {...props}>
    <img src={src} alt="" style={{ display: "block", maxWidth: "none" }} />
  </Box>
);

/** An inline SVG from a mockup at its own size, in the flow. */
export const Icon = ({ src }: { src: string }) => (
  <img src={src} alt="" style={{ display: "block", flexShrink: 0 }} />
);

const NAV_HEIGHT = 60;

/** Whether the element has scrolled up to the fixed nav's bottom edge. */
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
      setReached(top !== undefined && top <= NAV_HEIGHT);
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

/**
 * A subpage hero's opening: space for the fixed nav, then the title and its
 * lede, which fade in on load. `titleSpacing` is the title's letter spacing;
 * `ledeW` the lede's width.
 */
/** Display 1 from tablets up, Display 3 on phones. */
const D1 = brandTypeStyle("d1");
const D3 = brandTypeStyle("d3");
const display1Title = {
  fontFamily: D1.fontFamily,
  fontWeight: D1.fontWeight,
  fontSize: { base: D3.fontSize, md: D1.fontSize },
  lineHeight: { base: D3.lineHeight, md: D1.lineHeight },
  letterSpacing: { base: D3.letterSpacing, md: D1.letterSpacing },
};

export const HeroIntro = ({
  title,
  titleSpacing,
  lede,
  ledeW,
  display1,
}: {
  title: string;
  titleSpacing: string;
  lede: string;
  ledeW: string;
  /** Sets the title in Display 1, as the page's `<h1>`. */
  display1?: boolean;
}) => (
  <>
    <Box h={`${NAV_HEIGHT}px`} flexShrink={0} />
    <Stack
      gap={brandSpace.gap.sm}
      w="full"
      pt={{ base: "72px", lg: "136px" }}
      pb={{ base: "48px", lg: "96px" }}
      px={brandSpace.margin}
    >
      <RevealBlock immediate>
        {display1 ? (
          <Text as="h1" {...display1Title} color={c.blue.void}>
            {title}
          </Text>
        ) : (
          <Text
            {...canon(500)}
            // Display 2's size, one step up from Display 3; Display 3 on
            // phones, so a long title holds to two lines.
            fontSize={{ base: "36px", md: "44px" }}
            lineHeight={{ base: "40px", md: "48px" }}
            letterSpacing={titleSpacing}
            color={c.blue.void}
          >
            {title}
          </Text>
        )}
      </RevealBlock>
      <RevealBlock immediate delay={0.3} w={ledeW} maxW="full">
        <Text
          {...geist(300)}
          fontSize="16px"
          lineHeight="24px"
          color={c.blue.void}
        >
          {lede}
        </Text>
      </RevealBlock>
    </Stack>
  </>
);

/** Where the site's pages live; an entry with no page has no target. */
export const SITE = {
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
export const LOGIN_URL = "https://app.rengoai.com/";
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
                  {...geist()}
                  fontSize="15px"
                  lineHeight="20px"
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
    ...geist(400, tone),
    fontSize: "15px",
    lineHeight: "20px",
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
      bg={scrolled ? c.neutral.paper : "transparent"}
      borderBottomWidth="1px"
      borderColor={scrolled ? brandSemantic["hairline-divider"] : "transparent"}
      transition="color 200ms ease, background-color 200ms ease, border-color 200ms ease"
    >
      <Flex
        h={`${NAV_HEIGHT - 1}px`}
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
          {...geist()}
          fontSize="20px"
          lineHeight="26px"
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
                fontSize="17px"
                lineHeight="24px"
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

/** One horizontal rule row of a capability list. */
export const CapabilityRow = ({
  title,
  body,
  rule,
  py = "12px",
  titleWeight = 400,
}: {
  title: string;
  body?: string;
  rule: string;
  py?: string;
  titleWeight?: number;
}) => (
  <Stack gap="6px" py={py} borderTopWidth="1px" borderColor={rule} w="full">
    <Text
      {...geist(titleWeight)}
      fontSize="16px"
      lineHeight="22px"
      color={brandSemantic["primary-text"]}
    >
      {title}
    </Text>
    {body && (
      <Text
        {...geist()}
        fontSize="14px"
        lineHeight="21px"
        color={brandSemantic["secondary-text"]}
      >
        {body}
      </Text>
    )}
  </Stack>
);

/** Every piece of the footer is set Light. */
const FOOTER_WEIGHT = 300;

type FooterColumn = {
  heading: string;
  links: { label: string; to?: string }[];
};

/** The light footer's extra column, between About us and Resources. */
const FOOTER_SOLUTIONS: FooterColumn = {
  heading: "Solutions",
  links: [
    { label: "Portfolio Management" },
    { label: "Value Creation", to: SITE.valueCreation },
    { label: "Investor Relations", to: SITE.investorRelations },
    { label: "Legal & Compliance" },
  ],
};

const FOOTER_LINKS: FooterColumn[] = [
  {
    heading: "About us",
    links: [
      { label: "Data intelligence platform", to: SITE.platform },
      { label: "Applied AI services" },
      { label: "Blog", to: SITE.blog },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Careers", to: SITE.careers },
      { label: "Trust Center" },
      { label: "Privacy Policy", to: SITE.privacy },
      { label: "Terms & Conditions", to: SITE.terms },
    ],
  },
];

/**
 * The footer's two tones: `dark` (every page's, on noir) and `light` (the
 * landing page's, on near-white with black type and a Solutions column).
 */
const FOOTER_TONES = {
  dark: {
    bg: c.neutral.noir,
    border: "transparent",
    logo: c.neutral.paper,
    tagline: c.neutral.slate,
    heading: c.gray[600],
    link: c.neutral.paper,
    rule: c.night[750],
    copyright: c.neutral.graphite,
    type: "dark" as BrandTone,
  },
  light: {
    bg: "#fafafa",
    border: "#ececec",
    logo: "#000000",
    tagline: c.neutral.slate,
    heading: "#505050",
    link: "#000000",
    rule: "#e2e2e2",
    copyright: c.neutral.graphite,
    type: "light" as BrandTone,
  },
};
export type FooterTone = keyof typeof FOOTER_TONES;

const Copyright = ({
  color = c.neutral.graphite,
  ...props
}: BoxProps & { color?: string }) => (
  <Box {...props}>
    <Text
      {...geist(FOOTER_WEIGHT, "dark")}
      fontSize="10px"
      lineHeight="1.5"
      color={color}
    >
      © 2026 Rengo AI, Inc. All rights reserved.
    </Text>
  </Box>
);

/**
 * The site footer, on the brand grid. From `lg` up it is the mockup's 400px
 * band: the brand block on columns 1–3 and the three link columns on 4–6,
 * 7–9 and 10–12, each with its divider on its first column's edge. On
 * tablets the brand block spans all 8 columns and the link columns 4 each
 * (two to a row); on phones everything spans the 4. Below `lg` the
 * copyright moves to the end.
 */
export const SiteFooter = ({ tone = "dark" }: { tone?: FooterTone }) => {
  const t = FOOTER_TONES[tone];
  const columns =
    tone === "light"
      ? [FOOTER_LINKS[0], FOOTER_SOLUTIONS, ...FOOTER_LINKS.slice(1)]
      : FOOTER_LINKS;
  return (
    <Box
      bg={t.bg}
      borderTopWidth={tone === "light" ? "1px" : "0"}
      borderColor={t.border}
      h={{ base: "auto", lg: "400px" }}
      px={brandSpace.margin}
      py="40px"
      overflow="hidden"
    >
      <Grid12
        h="full"
        rowGap={{ base: "48px", md: "32px", lg: "0" }}
        alignItems="stretch"
      >
        <GridCol span={{ base: "full", lg: 3 }}>
          <Stack h={{ lg: "full" }} justify="space-between" align="flex-start">
            <Stack gap="32px" align="flex-start">
              <Stack gap="12px">
                <SiteLink
                  to={SITE.home}
                  aria-label="Rengo home"
                  {...canon(300)}
                  fontSize="32px"
                  lineHeight="1"
                  letterSpacing="-0.64px"
                  color={t.logo}
                >
                  rengo
                </SiteLink>
                <Text
                  {...geist(FOOTER_WEIGHT, t.type)}
                  fontSize="12px"
                  lineHeight="1.25"
                  color={t.tagline}
                  w="163px"
                >
                  Data intelligence platform and applied AI services
                </Text>
              </Stack>
              <Button
                variant="secondary"
                size="sm"
                fontWeight={FOOTER_WEIGHT}
                href={CONTACT_HREF}
                {...(tone === "light"
                  ? {
                      bg: "#000000",
                      color: c.neutral.white,
                      _hover: { bg: c.neutral.noir },
                    }
                  : {})}
              >
                {"Book a call -->"}
              </Button>
            </Stack>
            <Copyright
              color={t.copyright}
              display={{ base: "none", lg: "block" }}
            />
          </Stack>
        </GridCol>
        {columns.map(({ heading, links }) => (
          <GridCol key={heading} span={{ base: "full", md: 4, lg: 3 }}>
            <Stack
              h={{ lg: "full" }}
              gap={{ base: "24px", lg: "0" }}
              justify="space-between"
              px="12px"
              pb="8px"
              borderLeftWidth="1px"
              borderColor={t.rule}
            >
              <Stack
                gap="20px"
                {...geist(FOOTER_WEIGHT, t.type)}
                lineHeight="1.5"
              >
                <Text fontSize="10px" color={t.heading}>
                  {heading}
                </Text>
                <Stack gap="8px" fontSize="14px" color={t.link}>
                  {links.map(({ label, to }) => (
                    <SiteLink
                      key={label}
                      to={to}
                      whiteSpace="nowrap"
                      _hover={to ? { opacity: 0.75 } : undefined}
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
        <GridCol span="full" display={{ base: "block", lg: "none" }}>
          <Copyright color={t.copyright} />
        </GridCol>
      </Grid12>
    </Box>
  );
};
