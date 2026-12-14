import {
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
} from "@/brand-system";
import { NAV_H } from "@/components/site/site-constants";
import { prefersReducedMotion } from "@/shared/utils/motion";
import { Box, chakra } from "@chakra-ui/react";
import { ChevronDown } from "lucide-react";
import React from "react";
import "./article-contents.css";

/**
 * Long-form reading on the brand system: a contents rail in the grid's
 * first columns and the text in a reading column beside it. Body copy is a
 * step of the brand type scale with a looser leading than the scale's,
 * which is set for short copy, not running paragraphs.
 */

/** Text and headings. */
export const ARTICLE_INK = brandSemantic["primary-text"];
/** Secondary details. */
export const ARTICLE_MUTED = brandSemantic["tertiary-text"];
/** The reading pages' hairline: the hairline-divider token is too faint to
 * see on paper. */
export const ARTICLE_RULE = c.gray[225];

/** Which body size a page reads at: `md` (Body MD) for legal text and
 * roles, `lg` (Body LG) for essays. */
export type ArticleSize = "md" | "lg";
const ArticleSizeContext = React.createContext<ArticleSize>("md");

const PROSE: Record<ArticleSize, object> = {
  md: { ...brandTypeStyle("bodyMd"), lineHeight: "26px" },
  lg: {
    ...brandTypeStyle("bodyLg"),
    fontWeight: 350,
    fontSize: { base: "18px", md: "20px" },
    lineHeight: { base: "28px", md: "31px" },
  },
};

/** Body copy at the page's size, in secondary ink. */
export const useProseStyle = () => ({
  ...PROSE[React.useContext(ArticleSizeContext)],
  color: brandSemantic["secondary-text"],
});

/** Captions and other small print. */
export const SMALL = {
  ...brandTypeStyle("captionMd"),
  color: ARTICLE_MUTED,
} as const;

/** Headings land under the fixed nav, with room above. */
const ANCHOR_OFFSET = `${NAV_H + 32}px`;

/** A heading's anchor: "What changes with…" → "what-changes-with". */
export const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Scrolls to a section and puts its anchor in the address. The router takes
 * over in-page links, so the browser's own jump never happens.
 */
const goToSection = (event: React.MouseEvent, id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
  history.pushState(null, "", `#${id}`);
};

/** Pages with at least this many sections list them. */
const CONTENTS_MIN = 3;

/** Where the reader is: the last heading scrolled past the nav. */
const useActiveHeading = (ids: string[]) => {
  const [active, setActive] = React.useState<string | undefined>(ids[0]);
  React.useEffect(() => {
    if (!ids.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // A third of the way down the screen, so a section counts once its
      // heading is comfortably in view.
      const line = Math.max(NAV_H + 48, window.innerHeight / 3);
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the foot of the page the last sections can't scroll that high.
      // Only once the reader has scrolled: on load the page may not have
      // its full height yet, and would look as if it were at the foot.
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;
      setActive(atEnd ? ids[ids.length - 1] : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);
  return active;
};

/**
 * The page's sections: on desktop a sticky list in the rail, below it a
 * disclosure above the text.
 */
const ArticleContents = ({
  headings,
  rail,
}: {
  headings: string[];
  rail: boolean;
}) => {
  const ids = React.useMemo(() => headings.map(headingId), [headings]);
  const active = useActiveHeading(ids);
  const links = (
    <ol>
      {headings.map((text, index) => (
        <li key={text}>
          <a
            href={`#${ids[index]}`}
            aria-current={ids[index] === active ? "location" : undefined}
            onClick={(event) => goToSection(event, ids[index])}
          >
            {text}
          </a>
        </li>
      ))}
    </ol>
  );
  return rail ? (
    <nav className="article-rail" aria-label="On this page">
      <p>On this page</p>
      {links}
    </nav>
  ) : (
    <details className="article-contents">
      <summary>
        On this page
        <ChevronDown size={16} aria-hidden />
      </summary>
      {links}
    </details>
  );
};

/**
 * The reading area. On desktop the contents rail takes columns 1–3 and the
 * text columns 5–10 (about 680px at 1440); below desktop the text runs the
 * grid's width up to the same measure, with the contents above it.
 */
export const ArticleBody: React.FC<{
  children: React.ReactNode;
  contents?: string[];
  size?: ArticleSize;
}> = ({ children, contents = [], size = "md" }) => {
  const listed = contents.length >= CONTENTS_MIN;
  return (
    <ArticleSizeContext.Provider value={size}>
      <Box
        px={brandSpace.margin}
        pb={brandSpace.sectionY}
        // Long URLs break rather than widening the page on phones.
        css={{ "& a": { overflowWrap: "anywhere" } }}
      >
        <Grid12 rowGap="0">
          {listed && (
            <GridCol start={1} span={3} display={{ base: "none", lg: "block" }}>
              <ArticleContents headings={contents} rail />
            </GridCol>
          )}
          <GridCol
            start={{ base: 1, lg: 5 }}
            span={{ base: "full", lg: 6 }}
            maxW={{ base: "680px", lg: "none" }}
          >
            {listed && (
              <Box display={{ base: "block", lg: "none" }}>
                <ArticleContents headings={contents} rail={false} />
              </Box>
            )}
            <ArticleFlow>{children}</ArticleFlow>
          </GridCol>
        </Grid12>
      </Box>
    </ArticleSizeContext.Provider>
  );
};

/** The body's blocks, evenly spaced. */
export const ArticleFlow: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Box
    display="flex"
    flexDirection="column"
    gap={React.useContext(ArticleSizeContext) === "lg" ? "24px" : "18px"}
  >
    {children}
  </Box>
);

/** A section heading (Header 5), with a # to link to it on hover. */
export const ArticleHeading: React.FC<{ text: string }> = ({ text }) => {
  const id = headingId(text);
  return (
    <chakra.h2
      id={id}
      {...brandTypeStyle("h5")}
      color={ARTICLE_INK}
      mt="32px"
      position="relative"
      scrollMarginTop={ANCHOR_OFFSET}
      css={{ textWrap: "balance", "&:hover > a": { opacity: 1 } }}
    >
      <chakra.a
        href={`#${id}`}
        onClick={(event) => goToSection(event, id)}
        aria-label={`Link to ${text}`}
        position="absolute"
        right="100%"
        pr="12px"
        fontWeight={350}
        color={ARTICLE_MUTED}
        textDecoration="none"
        opacity={0}
        transition="opacity 150ms ease"
        display={{ base: "none", lg: "block" }}
        _focusVisible={{ opacity: 1 }}
      >
        #
      </chakra.a>
      {text}
    </chakra.h2>
  );
};

/** A heading within a section, a step under ArticleHeading. */
export const ArticleSubheading: React.FC<{ text: string }> = ({ text }) => (
  <chakra.h3
    {...brandTypeStyle("bodyMd")}
    fontWeight={450}
    color={ARTICLE_INK}
    mt="8px"
  >
    {text}
  </chakra.h3>
);

/** A paragraph of body copy. */
export const ArticleParagraph: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <chakra.p {...useProseStyle()}>{children}</chakra.p>;

/** A bulleted or numbered list, in body copy with muted markers. */
export const ArticleList: React.FC<{ items: string[]; ordered?: boolean }> = ({
  items,
  ordered,
}) => (
  <Box
    as={ordered ? "ol" : "ul"}
    pl="1.25em"
    listStyleType={ordered ? "decimal" : "disc"}
    display="flex"
    flexDirection="column"
    gap="8px"
    {...useProseStyle()}
    css={{ "& li::marker": { color: ARTICLE_MUTED } }}
  >
    {items.map((item) => (
      <Box as="li" key={item} pl="6px">
        {item}
      </Box>
    ))}
  </Box>
);
