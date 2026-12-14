import {
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
} from "@/brand-system";
import { ArticleBody, type ArticleSize } from "@/components/site/article";
import type { SitePhoto } from "@/components/site/photos";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { RevealBlock } from "@/features/brand-site/reveal-box";
import { Box, type BoxProps, chakra, Flex } from "@chakra-ui/react";
import type { ReactNode } from "react";

/**
 * The opening of the site's text pages (careers, the blog, roles, legal,
 * errors), after the draft site's subpage heroes: a caption line, then a
 * GT Canon title (Display 1 from tablets up, Display 3 on phones) and its
 * lede, fading in on load.
 */

const D1 = brandTypeStyle("d1");
const D3 = brandTypeStyle("d3");
/** Display 1 from tablets up, Display 3 on phones. */
export const pageTitleStyle = {
  fontFamily: D1.fontFamily,
  fontWeight: D1.fontWeight,
  fontSize: { base: D3.fontSize, md: D1.fontSize },
  lineHeight: { base: D3.lineHeight, md: D1.lineHeight },
  letterSpacing: { base: D3.letterSpacing, md: D1.letterSpacing },
  color: c.blue.void,
  css: { textWrap: "balance" },
} as const;

/** A caption line: the page's kind, a date, a place. */
export const PageMeta = ({ items }: { items: ReactNode[] }) => (
  <Flex
    {...brandTypeStyle("captionMd")}
    color={brandSemantic["tertiary-text"]}
    gap="10px"
    wrap="wrap"
    align="center"
  >
    {items.map((item, i) => (
      <Flex key={i} gap="10px" align="center">
        {i > 0 && <Box as="span" aria-hidden boxSize="4px" bg={c.blue.mist} />}
        {item}
      </Flex>
    ))}
  </Flex>
);

type PageHeroProps = {
  title: ReactNode;
  /** The caption line above the title. */
  meta?: ReactNode[];
  /** A paragraph under the title. */
  lede?: ReactNode;
  /** The title's element: `h1` unless the page names itself elsewhere. */
  as?: "h1" | "h2" | "p";
  /**
   * `page` sets the hero from the left margin, as the draft's subpages do;
   * `reading` puts the caption in the rail's columns and the title over
   * the reading column, as the text below it runs.
   */
  layout?: "page" | "reading";
};

export const PageHero = ({
  title,
  meta,
  lede,
  as = "h1",
  layout = "page",
}: PageHeroProps) => {
  const reading = layout === "reading";
  return (
    <Box
      px={brandSpace.margin}
      pt={{ base: "48px", lg: "120px" }}
      pb={{ base: "40px", lg: "72px" }}
    >
      <Grid12 rowGap={brandSpace.gap.sm}>
        {meta && (
          <GridCol
            start={1}
            span={{ base: "full", lg: reading ? 3 : 12 }}
            pt={{ lg: reading ? "14px" : "0" }}
          >
            <RevealBlock immediate>
              <PageMeta items={meta} />
            </RevealBlock>
          </GridCol>
        )}
        <GridCol
          start={{ base: 1, lg: reading ? 5 : 1 }}
          span={{ base: "full", lg: reading ? 8 : 9 }}
        >
          <RevealBlock immediate delay={0.1}>
            <chakra.h1 as={as} {...pageTitleStyle} maxW="920px">
              {title}
            </chakra.h1>
          </RevealBlock>
          {lede && (
            <RevealBlock immediate delay={0.3} mt={brandSpace.gap.md}>
              <chakra.p
                {...brandTypeStyle("lead")}
                lineHeight="26px"
                color={c.blue.void}
                maxW="560px"
              >
                {lede}
              </chakra.p>
            </RevealBlock>
          )}
        </GridCol>
      </Grid12>
    </Box>
  );
};

/** A site photo, unretouched, cropped to its box around its subject. */
export const PagePhoto = ({
  photo,
  priority,
  ...props
}: BoxProps & { photo: SitePhoto; priority?: boolean }) => (
  <Box
    position="relative"
    overflow="hidden"
    rounded="4px"
    bg={photo.background ?? c.gray[100]}
    {...props}
  >
    <chakra.img
      src={photo.src}
      alt=""
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      position="absolute"
      inset="0"
      w="full"
      h="full"
      objectFit="cover"
      objectPosition={photo.position ?? photo.focus}
    />
  </Box>
);

/** A cover across the grid's width, under the hero. */
const Cover = ({ children }: { children: ReactNode }) => (
  <Box px={brandSpace.margin} pb={{ base: "48px", lg: "96px" }}>
    <RevealBlock immediate delay={0.4}>
      <Box
        aspectRatio={{ base: "3 / 2", md: "2 / 1" }}
        rounded="4px"
        overflow="hidden"
        bg={c.gray[100]}
        css={{
          "& > *": { width: "100%", height: "100%" },
          "& > img": { objectFit: "cover" },
        }}
      >
        {children}
      </Box>
    </RevealBlock>
  </Box>
);

type EditorialProps = {
  title: string;
  description?: string;
  meta: ReactNode[];
  /** The cover under the title; a page without one goes straight to its
   * text. */
  image?: ReactNode;
  /** The sections to list in the contents rail. */
  contents?: string[];
  size?: ArticleSize;
  /** Whether the footer opens with the site's call to action. */
  outro?: boolean;
  children: ReactNode;
};

/** A long-form page: hero, cover, then the text in its reading column. */
export const Editorial = ({
  title,
  description,
  meta,
  image,
  contents,
  size,
  outro = false,
  children,
}: EditorialProps) => (
  <>
    <SiteNav />
    <chakra.main id="main">
      <chakra.article>
        <PageHero
          title={title}
          meta={meta}
          lede={description}
          layout="reading"
        />
        {image && <Cover>{image}</Cover>}
        <ArticleBody contents={contents} size={size}>
          {children}
        </ArticleBody>
      </chakra.article>
    </chakra.main>
    <SiteFooter outro={outro} />
  </>
);
