import {
  brandColor as c,
  brandColorVars,
  brandSemantic,
  brandTypeStyle,
} from "@/brand-system";
import { geist } from "@/features/brand-site/shared";
import { Box, chakra, Flex, Stack } from "@chakra-ui/react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router";
import { commentsForPage, type ReviewComment } from "./review-comments";

/**
 * The redline review layer: a count widget fixed at the right edge's middle
 * that opens the page's comments, and, from tablet up, a red rail down the
 * page's right edge bracketing each commented section, with a numbered tab
 * whose callout shows the comments. Comments come from `review-comments.ts`.
 *
 * Markers are placed in document coordinates, measured from the sections
 * themselves, so scrolling costs nothing and they follow any layout change.
 * Everything sits under the site nav (z 10), so the nav and its phone menu
 * stay on top.
 */

/** Redline red: not a brand primitive on purpose, so review marks never read as the page. */
const RED = "#e5322d";
const RED_SOFT = "color-mix(in srgb, #e5322d 8%, transparent)";
const Z = 9;
const NAV_CLEARANCE = 72;
const TABLET_QUERY = "(min-width: 768px)";

const sans = (weight: number) => geist(weight);

const findAnchor = (section: string) =>
  document.querySelector<HTMLElement>(`[data-review="${section}"]`) ??
  document.querySelector<HTMLElement>(`section[data-motion="${section}"]`);

type Span = { top: number; height: number };
type Group = { section: string; comments: ReviewComment[]; first: number };

const useMatchMedia = (query: string) => {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
};

/** Each section's span in document coordinates, kept current as the page lays out. */
const useSectionSpans = (sections: string[]) => {
  const [spans, setSpans] = useState<Record<string, Span | null>>({});
  const key = sections.join("|");

  useLayoutEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const next: Record<string, Span | null> = {};
      for (const section of key.split("|")) {
        const el = findAnchor(section);
        if (!el) {
          next[section] = null;
          continue;
        }
        const r = el.getBoundingClientRect();
        next[section] = {
          top: Math.round(r.top + window.scrollY),
          height: Math.round(r.height),
        };
      }
      setSpans((prev) =>
        JSON.stringify(prev) === JSON.stringify(next) ? prev : next,
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    // Lazy pages and images mount after the overlay does.
    const mutations = new MutationObserver(schedule);
    mutations.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
    };
  }, [key]);

  return spans;
};

/** Shows the review layer on pages that have comments, and nothing elsewhere. */
export const ReviewOverlay = () => {
  const { pathname } = useLocation();
  const comments = useMemo(() => commentsForPage(pathname), [pathname]);
  if (comments.length === 0) return null;
  return createPortal(
    <Box style={brandColorVars} data-review-overlay="">
      <ReviewLayer key={pathname} comments={comments} />
    </Box>,
    document.body,
  );
};

const ReviewLayer = ({ comments }: { comments: ReviewComment[] }) => {
  const wide = useMatchMedia(TABLET_QUERY);
  const [panelOpen, setPanelOpen] = useState(false);
  const [pinned, setPinned] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const groups = useMemo(() => {
    const bySection = new Map<string, Group>();
    comments.forEach((comment, i) => {
      const group = bySection.get(comment.section);
      if (group) group.comments.push(comment);
      else
        bySection.set(comment.section, {
          section: comment.section,
          comments: [comment],
          first: i + 1,
        });
    });
    return [...bySection.values()];
  }, [comments]);

  const spans = useSectionSpans(groups.map((g) => g.section));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPanelOpen(false);
      setPinned(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = useCallback(
    (section: string) => {
      const el = findAnchor(section);
      setPanelOpen(false);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: Math.max(0, top - 64), behavior: "smooth" });
      if (wide) setPinned(section);
    },
    [wide],
  );

  const open = pinned ?? hovered;

  return (
    <>
      {wide &&
        groups.map((group) => {
          const span = spans[group.section];
          if (!span) return null;
          return (
            <SectionMarker
              key={group.section}
              group={group}
              span={span}
              open={open === group.section}
              pinned={pinned === group.section}
              onHover={(on) =>
                setHovered((h) =>
                  on ? group.section : h === group.section ? null : h,
                )
              }
              onToggle={() =>
                setPinned((p) => (p === group.section ? null : group.section))
              }
            />
          );
        })}
      <CountWidget
        count={comments.length}
        compact={!wide}
        open={panelOpen}
        onToggle={() => setPanelOpen((o) => !o)}
      />
      {panelOpen && (
        <CommentPanel
          comments={comments}
          missing={(section) => spans[section] === null}
          onSelect={goTo}
          onClose={() => setPanelOpen(false)}
        />
      )}
    </>
  );
};

/** The red bracket down the right edge, its numbered tab and the callout. */
const SectionMarker = ({
  group,
  span,
  open,
  pinned,
  onHover,
  onToggle,
}: {
  group: Group;
  span: Span;
  open: boolean;
  pinned: boolean;
  onHover: (on: boolean) => void;
  onToggle: () => void;
}) => {
  // A section at the top of the page runs under the fixed nav.
  const tabOffset = span.top < NAV_CLEARANCE ? NAV_CLEARANCE : 24;
  const count = group.comments.length;
  const label =
    count === 1
      ? `${group.first}`
      : `${group.first}–${group.first + count - 1}`;
  return (
    <Box
      position="absolute"
      top={`${span.top}px`}
      right="0"
      h={`${span.height}px`}
      w="14px"
      zIndex={Z}
      pointerEvents="none"
      data-review-marker={group.section}
    >
      {/* The bracket: a line the section's height, ticked at each end. */}
      <Box
        position="absolute"
        insetY="0"
        right="0"
        w="3px"
        bg={RED}
        opacity={open ? 1 : 0.85}
      />
      <Box position="absolute" top="0" right="0" w="14px" h="3px" bg={RED} />
      <Box position="absolute" bottom="0" right="0" w="14px" h="3px" bg={RED} />
      {open && (
        <Box
          position="absolute"
          insetY="0"
          right="3px"
          w="11px"
          bg={RED_SOFT}
        />
      )}

      <Box
        position="sticky"
        top={`${NAV_CLEARANCE}px`}
        mt={`${tabOffset}px`}
        h="28px"
        pointerEvents="auto"
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
      >
        <chakra.button
          type="button"
          aria-expanded={open}
          aria-label={`Review comment ${label}: ${group.comments[0].sectionLabel}`}
          onClick={onToggle}
          onFocus={() => onHover(true)}
          onBlur={() => onHover(false)}
          position="absolute"
          top="0"
          right="0"
          minW="34px"
          h="28px"
          px="8px"
          bg={RED}
          color={c.neutral.white}
          borderTopLeftRadius="14px"
          borderBottomLeftRadius="14px"
          boxShadow={pinned ? `0 0 0 2px ${c.neutral.white}` : undefined}
          cursor="pointer"
          {...sans(500)}
          fontSize="13px"
          lineHeight="28px"
          textAlign="center"
          _focusVisible={{ outline: `2px solid ${RED}`, outlineOffset: "2px" }}
        >
          {label}
        </chakra.button>
        {open && (
          <Callout group={group} onClose={pinned ? onToggle : undefined} />
        )}
      </Box>
    </Box>
  );
};

const Callout = ({
  group,
  onClose,
}: {
  group: Group;
  onClose?: () => void;
}) => (
  <Box
    role="note"
    position="absolute"
    top="0"
    right="44px"
    w="300px"
    bg={c.neutral.white}
    borderLeftWidth="3px"
    borderColor={RED}
    rounded="4px"
    boxShadow={`0 12px 32px -8px color-mix(in srgb, ${c.blue.void} 28%, transparent)`}
    p="14px 16px"
  >
    <Flex justify="space-between" align="start" gap="12px" mb="8px">
      <Eyebrow>{group.comments[0].sectionLabel}</Eyebrow>
      {onClose && <CloseButton onClick={onClose} label="Close comment" />}
    </Flex>
    <Stack gap="10px">
      {group.comments.map((comment, i) => (
        <Flex key={comment.id} gap="8px" align="start">
          <Num>{group.first + i}</Num>
          <Box
            {...brandTypeStyle("bodySm")}
            color={brandSemantic["primary-text"]}
          >
            {comment.text}
          </Box>
        </Flex>
      ))}
    </Stack>
  </Box>
);

/** The count, fixed at the middle of the right edge. */
const CountWidget = ({
  count,
  compact,
  open,
  onToggle,
}: {
  count: number;
  compact: boolean;
  open: boolean;
  onToggle: () => void;
}) => (
  <chakra.button
    type="button"
    onClick={onToggle}
    aria-expanded={open}
    aria-label={`${count} review comment${count === 1 ? "" : "s"} on this page`}
    position="fixed"
    top="50%"
    right="0"
    transform="translateY(-50%)"
    zIndex={Z}
    display="flex"
    flexDirection="column"
    alignItems="center"
    gap="6px"
    py={compact ? "10px" : "14px"}
    px={compact ? "8px" : "10px"}
    bg={RED}
    color={c.neutral.white}
    borderTopLeftRadius="8px"
    borderBottomLeftRadius="8px"
    boxShadow={`0 8px 24px -6px color-mix(in srgb, ${RED} 55%, transparent)`}
    cursor="pointer"
    _hover={{ pr: compact ? "10px" : "14px" }}
    transition="padding 0.15s ease"
    _focusVisible={{
      outline: `2px solid ${c.blue.void}`,
      outlineOffset: "2px",
    }}
    data-review-count={count}
  >
    <Box
      minW="24px"
      h="24px"
      rounded="12px"
      bg={c.neutral.white}
      color={RED}
      {...sans(600)}
      fontSize="13px"
      lineHeight="24px"
      textAlign="center"
      px="6px"
    >
      {count}
    </Box>
    {!compact && (
      <Box
        {...sans(500)}
        fontSize="11px"
        letterSpacing="0.12em"
        textTransform="uppercase"
        css={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        Review
      </Box>
    )}
  </chakra.button>
);

const CommentPanel = ({
  comments,
  missing,
  onSelect,
  onClose,
}: {
  comments: ReviewComment[];
  missing: (section: string) => boolean;
  onSelect: (section: string) => void;
  onClose: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (ref.current?.contains(target)) return;
      if ((target as HTMLElement).closest?.("[data-review-count]")) return;
      onClose();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [onClose]);

  return (
    <Box
      ref={ref}
      role="dialog"
      aria-label="Review comments"
      position="fixed"
      top="50%"
      right={{ base: "56px", md: "64px" }}
      transform="translateY(-50%)"
      zIndex={Z}
      w="340px"
      maxW="calc(100vw - 72px)"
      maxH="min(70vh, 560px)"
      overflowY="auto"
      bg={c.neutral.white}
      borderTopWidth="3px"
      borderColor={RED}
      rounded="6px"
      boxShadow={`0 24px 56px -12px color-mix(in srgb, ${c.blue.void} 32%, transparent)`}
    >
      <Flex
        justify="space-between"
        align="center"
        px="16px"
        pt="14px"
        pb="10px"
        borderBottomWidth="1px"
        borderColor={brandSemantic["hairline-divider"]}
      >
        <Box {...brandTypeStyle("label")} color={brandSemantic["primary-text"]}>
          Review comments
          <chakra.span color={RED} ml="6px">
            {comments.length}
          </chakra.span>
        </Box>
        <CloseButton onClick={onClose} label="Close review comments" />
      </Flex>
      <Stack as="ol" gap="0" listStyleType="none" m="0" p="0">
        {comments.map((comment, i) => (
          <chakra.li
            key={comment.id}
            borderBottomWidth={i < comments.length - 1 ? "1px" : "0"}
            borderColor={brandSemantic["hairline-divider"]}
          >
            <chakra.button
              type="button"
              onClick={() => onSelect(comment.section)}
              display="flex"
              gap="10px"
              w="full"
              textAlign="left"
              px="16px"
              py="12px"
              cursor="pointer"
              _hover={{ bg: RED_SOFT }}
              _focusVisible={{ bg: RED_SOFT, outline: "none" }}
            >
              <Num>{i + 1}</Num>
              <Stack gap="4px" minW="0">
                <Eyebrow>
                  {comment.sectionLabel}
                  {missing(comment.section) && " · section not found"}
                </Eyebrow>
                <Box
                  {...brandTypeStyle("bodySm")}
                  color={brandSemantic["primary-text"]}
                >
                  {comment.text}
                </Box>
              </Stack>
            </chakra.button>
          </chakra.li>
        ))}
      </Stack>
    </Box>
  );
};

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <Box
    {...brandTypeStyle("captionSm")}
    color={RED}
    textTransform="uppercase"
    letterSpacing="0.08em"
  >
    {children}
  </Box>
);

const Num = ({ children }: { children: ReactNode }) => (
  <Box
    flexShrink={0}
    w="20px"
    h="20px"
    rounded="10px"
    bg={RED}
    color={c.neutral.white}
    {...sans(600)}
    fontSize="11px"
    lineHeight="20px"
    textAlign="center"
  >
    {children}
  </Box>
);

const CloseButton = ({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) => (
  <chakra.button
    type="button"
    onClick={onClick}
    aria-label={label}
    flexShrink={0}
    w="20px"
    h="20px"
    color={brandSemantic["tertiary-text"]}
    cursor="pointer"
    fontSize="16px"
    lineHeight="20px"
    _hover={{ color: brandSemantic["primary-text"] }}
  >
    ×
  </chakra.button>
);
