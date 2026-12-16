import {
  brandColor as c,
  brandGridSpanWidth,
  brandSpace,
  Quote,
} from "@/brand-system";
import { useMotionEnabled } from "@/motion";
import { Box, Flex } from "@chakra-ui/react";
import { type FocusEvent, useEffect, useRef } from "react";

/**
 * The customers' words, as on rengoai.com today (main's
 * features/landing/customer-quotes.tsx), unchanged: the fund's size and
 * kind, the quote, and who said it.
 */
const QUOTES = [
  {
    size: "$3.5B",
    firm: "mid-market PE firm",
    quote:
      "“Everyone has been asking for a single source of truth. Rengo brings it all together, and we're excited to roll it out across the firm.”",
    role: "Investment Associate",
  },
  {
    size: "$20B+",
    firm: "real estate fund",
    quote:
      "“It was really impressive how quickly you were able to adapt and add new features within the system. Once I gave you access to some of our high-level data, you could turn around, understand it, and funnel it in pretty quickly.”",
    role: "VP of Data & AI Strategy",
  },
  {
    size: "$1B",
    firm: "growth equity fund",
    quote:
      "“Rengo has evolved tremendously in just a few months. Being able to centralize our portfolio data, recall every deal we've evaluated, and make that knowledge instantly accessible across the team is incredibly powerful and something we're genuinely excited about.”",
    role: "Senior Associate",
  },
];

/** Drift speed, px per second. */
const SPEED = 28;
/** The largest gap token between cards, wider than the grid's gutter. */
const GAP = brandSpace.gap.lg;

/**
 * A fade across the page margins at both ends, so cards slip in and out
 * rather than clip, and the content area stays clear.
 */
const EDGE_FADE = `linear-gradient(90deg, transparent 0, black ${brandSpace.margin}, black calc(100% - ${brandSpace.margin}), transparent 100%)`;

/**
 * The row runs the page's full width (the caller bleeds it past the
 * margins), so content width is the box less a margin either side.
 */
const CONTENT = `(100cqw - 2 * ${brandSpace.margin})`;

/** Card widths in grid columns: 5 of 12, 5 of 8, the whole 4 on phones. */
const CARD_W = {
  base: brandGridSpanWidth(4, CONTENT),
  md: brandGridSpanWidth(5, CONTENT),
};

/**
 * One testimonial card: the Quote straight on the section's gray.100, a
 * whole number of grid columns wide, its text flush with its edges.
 */
const Card = ({
  q,
  k,
  copy,
}: {
  q: (typeof QUOTES)[number];
  k: number;
  copy?: boolean;
}) => (
  <Box
    data-quote-card={copy ? "copy" : k}
    role={copy ? undefined : "group"}
    aria-label={copy ? undefined : `Quote ${k + 1} of ${QUOTES.length}`}
    tabIndex={copy ? undefined : 0}
    flexShrink={0}
    w={CARD_W}
    py={{ base: "24px", md: "32px" }}
    _focusVisible={{
      outline: "2px solid",
      outlineColor: c.blue.ink,
      outlineOffset: "2px",
    }}
  >
    <Quote quote={q.quote} name={q.role} role={`${q.size} ${q.firm}`} />
  </Box>
);

/**
 * The three testimonial cards in a slow, endless drift to the left, a
 * marquee: the set is laid out twice, so when the first set has moved its
 * own width the loop starts over without a seam. It pauses while the
 * pointer or focus is on it, offscreen and in hidden tabs. Each card can be
 * reached once by keyboard (the copies are aria-hidden and not focusable),
 * and focusing one brings it into view.
 *
 * Under reduced motion it doesn't drift: one set in a row that scrolls
 * sideways.
 */
export const QuoteCarousel = () => {
  const enabled = useMotionEnabled();
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const set = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const pause = useRef({
    hover: false,
    focus: false,
    off: true,
    hidden: false,
  });

  useEffect(() => {
    const el = viewport.current;
    if (!enabled || !el) return;
    const io = new IntersectionObserver(([e]) => {
      pause.current.off = !e.isIntersecting;
    });
    io.observe(el);
    const onVisibility = () => {
      pause.current.hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const { hover, focus, off, hidden } = pause.current;
      if (hover || focus || off || hidden) return;
      if (!set.current || !track.current) return;
      // One set and the gutter after it: the distance after which the loop
      // looks the same again.
      const width =
        set.current.offsetWidth +
        (parseFloat(getComputedStyle(track.current).columnGap) || 0);
      if (!width) return;
      offset.current = (offset.current + SPEED * dt) % width;
      track.current.style.transform = `translate3d(${-offset.current}px, 0, 0)`;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  /** Brings a focused card fully into view, then holds still. */
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    pause.current.focus = true;
    const card = (e.target as HTMLElement).closest<HTMLElement>(
      "[data-quote-card]",
    );
    const box = viewport.current;
    if (!card || !box || !track.current) return;
    // A focused element can scroll even an overflow: hidden box; undo that.
    box.scrollLeft = 0;
    const left = card.offsetLeft - offset.current;
    const right = left + card.offsetWidth;
    if (left < 0 || right > box.clientWidth) {
      // Centred, or as near as the loop's start allows.
      const inset = Math.max(0, (box.clientWidth - card.offsetWidth) / 2);
      offset.current = Math.max(0, card.offsetLeft - inset);
      track.current.style.transform = `translate3d(${-offset.current}px, 0, 0)`;
    }
  };

  const cards = (copy?: boolean) =>
    QUOTES.map((q, k) => <Card key={k} q={q} k={k} copy={copy} />);

  if (!enabled)
    return (
      <Flex
        role="region"
        aria-label="Customer quotes"
        gap={GAP}
        overflowX="auto"
        pb="8px"
        px={brandSpace.margin}
        scrollPaddingInline={brandSpace.margin}
        css={{ containerType: "inline-size" }}
        onFocus={(e) =>
          (e.target as HTMLElement).scrollIntoView({
            block: "nearest",
            inline: "nearest",
          })
        }
      >
        {cards()}
      </Flex>
    );

  return (
    <Box
      ref={viewport}
      role="region"
      aria-label="Customer quotes"
      overflow="hidden"
      css={{
        maskImage: EDGE_FADE,
        WebkitMaskImage: EDGE_FADE,
        containerType: "inline-size",
      }}
      onMouseEnter={() => (pause.current.hover = true)}
      onMouseLeave={() => (pause.current.hover = false)}
      onFocus={onFocus}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          pause.current.focus = false;
      }}
      onScroll={(e) => {
        e.currentTarget.scrollLeft = 0;
      }}
    >
      <Flex
        ref={track}
        position="relative"
        gap={GAP}
        w="max-content"
        // The first card starts on column 1.
        pl={brandSpace.margin}
        willChange="transform"
      >
        <Flex ref={set} gap={GAP}>
          {cards()}
        </Flex>
        <Flex aria-hidden gap={GAP}>
          {cards(true)}
        </Flex>
      </Flex>
    </Box>
  );
};
