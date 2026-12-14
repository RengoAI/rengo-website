import { rootRoute } from "@/app/app-routes";
import {
  brandColor as c,
  brandFonts,
  brandTypeStyle,
  Surface,
} from "@/brand-system";
import {
  ARTICLE_INK as INK,
  ARTICLE_MUTED as MUTED,
  ARTICLE_RULE,
  ArticleHeading,
  ArticleList,
  ArticleParagraph,
  SMALL,
  useProseStyle,
} from "@/components/site/article";
import { Editorial } from "@/components/site/editorial";

import { FIGURES } from "@/features/blog/blog-figures";
import { FIGURE_WELL } from "@/features/blog/blog-styles";
import {
  formatPostDateShort,
  getPostBySlug,
  type PostBlock,
} from "@/features/blog/posts";
import { useRequiredStringParams } from "@/shared/hooks/use-required-string-params";
import { Box, chakra, Text } from "@chakra-ui/react";
import React from "react";
import { Navigate } from "react-router";

/** A graphic's or table's title, centred above it, as in the Business
 * Overview. */
const FigureTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Text
    as="figcaption"
    {...brandTypeStyle("label")}
    color={INK}
    textAlign="center"
    mb="16px"
  >
    {children}
  </Text>
);

/** A graphic in a well, with its caption under it, led by its title. */
const Figure: React.FC<{
  block: Extract<PostBlock, { type: "figure" }>;
}> = ({ block }) => {
  const Graphic = FIGURES[block.figure];
  return (
    <Box as="figure" my="12px">
      <FigureTitle>{block.title}</FigureTitle>
      <Box
        {...FIGURE_WELL}
        // The same faint rule as the shapes inside it.
        border="1px solid"
        borderColor={ARTICLE_RULE}
        borderRadius="4px"
        px={{ base: "16px", md: "40px" }}
        py="40px"
      >
        <Graphic />
      </Box>
      {block.caption && (
        <Text {...SMALL} mt="12px">
          {block.caption}
        </Text>
      )}
    </Box>
  );
};

/*
 * A table card in brand surfaces: a white card with a hairline outline and
 * hairline dividers, its header row on the muted fill.
 */
const TABLE_BORDER = ARTICLE_RULE;
const TABLE_SURFACE = c.neutral.white;
const TABLE_HEADER = c.gray[100];
/** The database column's shading, as in the Business Overview. */
const DATABASE_TINT = "site.figure.highlight";

/**
 * Two ways of doing something, side by side, in the app's table card. From
 * tablets up it's a table: a header row, the row labels down the left and a
 * column for each way, the second tinted. On phones each row stacks, its
 * two cells named by their column.
 */
const Comparison: React.FC<{
  block: Extract<PostBlock, { type: "comparison" }>;
}> = ({ block }) => {
  const columns = { base: "1fr", md: "1fr 1.6fr 1.6fr" };
  const tint = (i: number) => (i === 1 ? DATABASE_TINT : undefined);
  const rule = `1px solid ${TABLE_BORDER}`;
  const COLUMN_LABEL = {
    ...brandTypeStyle("captionSm"),
    color: INK,
    fontWeight: 450,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  } as const;
  return (
    <Box as="figure" my="12px">
      {block.title && <FigureTitle>{block.title}</FigureTitle>}
      <Box
        role="table"
        aria-label={block.title ?? "Comparison"}
        border={rule}
        borderRadius="4px"
        bg={TABLE_SURFACE}
        overflow="hidden"
      >
        <Box
          role="row"
          display={{ base: "none", md: "grid" }}
          gridTemplateColumns={columns.md}
          bg={TABLE_HEADER}
          borderBottom={rule}
        >
          <Box role="columnheader" />
          {block.columns.map((column, i) => (
            <Text
              key={column}
              role="columnheader"
              {...COLUMN_LABEL}
              px="16px"
              py="12px"
              bg={tint(i)}
            >
              {column}
            </Text>
          ))}
        </Box>
        {block.rows.map((row, r) => (
          <Box
            key={row.label}
            role="row"
            display="grid"
            gridTemplateColumns={columns}
            rowGap={{ base: "10px", md: 0 }}
            p={{ base: "16px", md: 0 }}
            borderTop={r === 0 ? undefined : rule}
          >
            <Text
              role="rowheader"
              {...SMALL}
              color={INK}
              fontWeight={400}
              px={{ md: "16px" }}
              py={{ md: "14px" }}
            >
              {row.label}
            </Text>
            {row.cells.map((cell, i) => (
              <Box
                key={block.columns[i]}
                role="cell"
                px={{ base: i === 1 ? "12px" : 0, md: "16px" }}
                py={{ base: i === 1 ? "10px" : 0, md: "14px" }}
                bg={tint(i)}
                borderRadius={{ base: i === 1 ? "4px" : 0, md: 0 }}
              >
                <Text
                  display={{ md: "none" }}
                  {...COLUMN_LABEL}
                  color={MUTED}
                  mb="2px"
                >
                  {block.columns[i]}
                </Text>
                <Text {...SMALL} color={INK}>
                  {cell}
                </Text>
              </Box>
            ))}
          </Box>
        ))}
      </Box>
      {block.caption && (
        <Text {...SMALL} mt="12px">
          {block.caption}
        </Text>
      )}
    </Box>
  );
};

/**
 * Text with the given phrases in bold, as the source bolds them: an
 * explicit choice per post (see AGENTS.md).
 */
const emphasise = (text: string, phrases: string[] = []): React.ReactNode => {
  if (!phrases.length) return text;
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`)).map((part, i) =>
    phrases.includes(part) ? (
      <chakra.strong key={i} fontWeight={500}>
        {part}
      </chakra.strong>
    ) : (
      part
    ),
  );
};

const Block: React.FC<{ block: PostBlock }> = ({ block }) => {
  switch (block.type) {
    case "paragraph":
      return (
        <ArticleParagraph>
          {emphasise(block.text, block.emphasis)}
        </ArticleParagraph>
      );
    case "heading":
      return <ArticleHeading text={block.text} />;
    case "list":
      return <ArticleList items={block.items} ordered={block.ordered} />;
    case "quote":
      return (
        <Box
          as="blockquote"
          borderLeft="1px solid"
          borderColor={ARTICLE_RULE}
          pl="24px"
          my="16px"
        >
          <Text
            fontFamily={brandFonts.display}
            fontWeight={400}
            fontSize={{ base: "22px", md: "26px" }}
            lineHeight={{ base: "28px", md: "32px" }}
            letterSpacing="-0.36px"
            color={INK}
          >
            {block.text}
          </Text>
        </Box>
      );
    case "figure":
      return <Figure block={block} />;
    case "comparison":
      return <Comparison block={block} />;
  }
};

/** The post in brief, on a white card ahead of the text. */
const ShortVersion: React.FC<{ text: string }> = ({ text }) => (
  <Surface tone="white" gap="12px" p={{ base: "20px", md: "28px" }} mb="16px">
    <chakra.h2 {...brandTypeStyle("captionMd")} color={MUTED}>
      The short version
    </chakra.h2>
    <chakra.p {...useProseStyle()} color={INK}>
      {text}
    </chakra.p>
  </Surface>
);

export const BlogPostPage: React.FC = () => {
  const { slug } = useRequiredStringParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return <Navigate to={rootRoute({}).blog({}).$} replace />;
  }

  return (
    <Editorial
      size="lg"
      outro
      title={post.title}
      description={post.dek}
      image={<img src={post.cover} alt="" fetchPriority="high" />}
      meta={[
        post.author.name,
        <time key="date" dateTime={post.date}>
          {formatPostDateShort(post.date)}
        </time>,
      ]}
    >
      {post.shortVersion && <ShortVersion text={post.shortVersion} />}
      {post.body.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </Editorial>
  );
};
