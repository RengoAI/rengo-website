import { rootRoute } from "@/app/app-routes";
import {
  Button,
  brandColor as c,
  brandFonts,
  brandSemantic,
  brandShadow,
  brandSpace,
} from "@/brand-system";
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
export const geist = (fontWeight = 400): Face => ({
  fontFamily: brandFonts.sans,
  fontWeight,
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
const useReachedNav = (ref: React.RefObject<HTMLElement | null>) => {
  const [reached, setReached] = useState(false);
  useEffect(() => {
    const update = () => {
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

/** Space the fixed nav takes over a hero, so the hero lays out below it. */
export const NavSpacer = () => <Box h={`${NAV_HEIGHT}px`} flexShrink={0} />;

/** Where the site's pages live; an entry with no page has no target. */
const SITE = {
  home: rootRoute({}).brandSite({}).$,
  platform: rootRoute({}).brandSitePlatform({}).$,
  valueCreation: rootRoute({}).brandSiteValueCreation({}).$,
  blog: rootRoute({}).blog({}).$,
  careers: rootRoute({}).careers({}).$,
  privacy: rootRoute({}).legal({}).privacyPolicy({}).$,
  terms: rootRoute({}).legal({}).termsOfService({}).$,
};

const RouterLink = chakra(Link);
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

const SOLUTIONS: { label: string; to?: string }[] = [
  { label: "Value Creation", to: SITE.valueCreation },
  { label: "Legal & Compliance" },
  { label: "Portfolio Management" },
  { label: "Investor Relations" },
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
  textProps: Face & { fontSize: string; lineHeight: string };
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
  trigger: React.RefObject<HTMLElement | null>;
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

  const link = { ...geist(), fontSize: "15px", lineHeight: "20px" };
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
        <Flex
          gap="40px"
          align="center"
          display={{ base: "none", md: "flex" }}
          {...link}
        >
          <SiteLink to={SITE.platform}>Platform</SiteLink>
          <SolutionsMenu textProps={link} />
          <Text>Company</Text>
        </Flex>
        <Flex gap={{ base: "12px", md: "24px" }} align="center">
          <Text display={{ base: "none", md: "block" }} {...link}>
            Log in
          </Text>
          <Button variant={dark ? "primary" : "secondary"} size="sm">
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
                color={to ? undefined : brandSemantic["secondary-text"]}
              >
                {label}
              </SiteLink>
            ))}
          </Stack>
          {["Company", "Log in"].map((label) => (
            <Text
              key={label}
              py="14px"
              borderTopWidth="1px"
              borderColor={brandSemantic["hairline-divider"]}
            >
              {label}
            </Text>
          ))}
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

const FOOTER_LINKS: {
  heading: string;
  links: { label: string; to?: string }[];
}[] = [
  {
    heading: "About us",
    links: [
      { label: "Home", to: SITE.home },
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
  {
    heading: "Solutions",
    links: [
      { label: "Portfolio Management" },
      { label: "Value Creation", to: SITE.valueCreation },
      { label: "Investor Relations" },
      { label: "Legal & Compliance" },
    ],
  },
];

const Copyright = (props: BoxProps) => (
  <Box {...props}>
    <Text
      {...geist()}
      fontSize="10px"
      lineHeight="1.5"
      color={c.neutral.graphite}
    >
      © 2026 Rengo AI, Inc. All rights reserved.
    </Text>
  </Box>
);

/**
 * The site footer. From `lg` up it is the mockup's 400px band, brand block
 * left and three link columns right; below `lg` they stack, the columns side
 * by side from `md` and one above another below it, and the copyright moves
 * to the end.
 */
export const SiteFooter = () => (
  <Flex
    bg={c.neutral.noir}
    h={{ base: "auto", lg: "400px" }}
    px={brandSpace.margin}
    py="40px"
    gap={{ base: "48px", lg: "0" }}
    direction={{ base: "column", lg: "row" }}
    justify="space-between"
    overflow="hidden"
  >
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
            color={c.neutral.paper}
          >
            rengo
          </SiteLink>
          <Text
            {...geist()}
            fontSize="12px"
            lineHeight="1.25"
            color={c.neutral.slate}
            w="163px"
          >
            Data intelligence platform and applied AI services
          </Text>
        </Stack>
        <Button variant="secondary" size="sm">
          {"Book a call -->"}
        </Button>
      </Stack>
      <Box h="21px" w="55px" display={{ base: "none", lg: "block" }} />
      <Copyright display={{ base: "none", lg: "block" }} />
    </Stack>
    <Flex
      gap={{ base: "32px", md: "20px" }}
      h={{ lg: "full" }}
      direction={{ base: "column", md: "row" }}
    >
      {FOOTER_LINKS.map(({ heading, links }) => (
        <Stack
          key={heading}
          w={{ base: "full", lg: "267px" }}
          flex={{ md: "1 0 0", lg: "none" }}
          h={{ lg: "full" }}
          gap={{ base: "24px", lg: "0" }}
          justify="space-between"
          px="12px"
          pb="8px"
          borderLeftWidth="1px"
          borderColor={c.night[750]}
        >
          <Stack gap="20px" {...geist()} lineHeight="1.5">
            <Text fontSize="10px" color={c.gray[600]}>
              {heading}
            </Text>
            <Stack gap="8px" fontSize="14px" color={c.neutral.paper}>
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
          <Box boxSize="4px" bg={c.night[750]} />
        </Stack>
      ))}
    </Flex>
    <Copyright display={{ base: "block", lg: "none" }} />
  </Flex>
);
