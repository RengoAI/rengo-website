import {
  brandColor as c,
  brandSemantic,
  brandSpace,
  brandTypeStyle,
  Grid12,
  GridCol,
  Section,
} from "@/brand-system";
import { PageMeta, pageTitleStyle } from "@/components/site/editorial";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { RevealBlock, RevealBox } from "@/features/brand-site/reveal-box";
import { RouterLink } from "@/features/brand-site/shared";
import {
  formatPostDateShort,
  type Post,
  postPath,
  POSTS,
} from "@/features/blog/posts";
import { RevealGroup } from "@/motion";
import {
  Box,
  chakra,
  createListCollection,
  Flex,
  Select,
  Stack,
} from "@chakra-ui/react";
import { Check, ChevronDown } from "lucide-react";
import { useRef, useState } from "react";
import "./blog.css";

/** The hairline between bands: the hairline-divider token is too faint to
 * see on paper. */
const RULE = c.gray[225];

const categories = createListCollection({
  items: [
    { label: "All categories", value: "all" },
    ...Array.from(new Set(POSTS.map((post) => post.category)), (name) => ({
      label: name,
      value: name,
    })),
  ],
});

/** The latest post, across the grid: cover in columns 1–8, its copy 9–12. */
const Feature = ({ post }: { post: Post }) => (
  <Box
    px={brandSpace.margin}
    pt={{ base: "40px", lg: "96px" }}
    pb={{ base: "56px", lg: "96px" }}
  >
    <RouterLink
      to={postPath(post.slug)}
      className="blog-card"
      display="block"
      color="inherit"
      textDecoration="none"
    >
      <Grid12 rowGap="24px" alignItems="end">
        <GridCol span={{ base: "full", lg: 8 }}>
          <RevealBlock immediate>
            <Box className="blog-cover" aspectRatio="16 / 9">
              <img src={post.cover} alt="" fetchPriority="high" />
            </Box>
          </RevealBlock>
        </GridCol>
        <GridCol start={{ base: 1, lg: 9 }} span={{ base: "full", lg: 4 }}>
          <RevealBlock immediate delay={0.2}>
            <Stack gap="16px">
              <PageMeta
                items={[
                  post.category,
                  <time key="date" dateTime={post.date}>
                    {formatPostDateShort(post.date)}
                  </time>,
                ]}
              />
              <chakra.h1
                className="blog-card-title"
                {...pageTitleStyle}
                fontSize={{ base: "30px", md: "36px" }}
                lineHeight={{ base: "34px", md: "38px" }}
                letterSpacing="-0.88px"
              >
                {post.title}
              </chakra.h1>
              <chakra.p
                {...brandTypeStyle("bodyMd")}
                color={brandSemantic["secondary-text"]}
              >
                {post.summary}
              </chakra.p>
            </Stack>
          </RevealBlock>
        </GridCol>
      </Grid12>
    </RouterLink>
  </Box>
);

export const BlogIndexPage = () => {
  const filter = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState("all");
  const [featured, ...otherPosts] = POSTS;
  const all = category === "all";
  const posts = all
    ? otherPosts
    : POSTS.filter((post) => post.category === category);
  const Heading = all ? chakra.h2 : chakra.h1;
  const CardHeading = all ? chakra.h3 : chakra.h2;
  return (
    <>
      <SiteNav />
      <chakra.main id="main">
        {all && <Feature post={featured} />}
        <Section
          name="blog-posts"
          rule={all ? RULE : undefined}
          pt={{ base: "56px", lg: "96px" }}
          gap={{ base: "32px", lg: "56px" }}
        >
          <Flex
            ref={filter}
            className="blog-filter"
            justify="space-between"
            align={{ base: "flex-start", md: "center" }}
            direction={{ base: "column", md: "row" }}
            gap="20px"
          >
            <Heading
              {...brandTypeStyle("h3")}
              fontSize={{ base: "28px", md: "36px" }}
              lineHeight={{ base: "32px", md: "38px" }}
              color={brandSemantic["primary-text"]}
            >
              All Posts
            </Heading>
            <Select.Root
              unstyled
              collection={categories}
              value={[category]}
              onValueChange={({ value }) => {
                setCategory(value[0]);
                // Adding or removing the feature can push the menu off screen.
                requestAnimationFrame(() => {
                  filter.current?.scrollIntoView({ block: "nearest" });
                });
              }}
              positioning={{ sameWidth: true }}
            >
              <Select.HiddenSelect />
              <Select.Control>
                <Select.Trigger aria-label="Filter by category">
                  <Select.ValueText />
                  <ChevronDown size={16} />
                </Select.Trigger>
              </Select.Control>
              <Select.Positioner>
                <Select.Content>
                  {categories.items.map((item) => (
                    <Select.Item key={item.value} item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator>
                        <Check size={15} />
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Positioner>
            </Select.Root>
          </Flex>
          <RevealGroup>
            <Grid12
              as="ul"
              listStyleType="none"
              rowGap={{ base: "48px", lg: "64px" }}
            >
              {posts.map((post) => (
                <GridCol as="li" key={post.slug} span={{ base: "full", md: 4 }}>
                  <RevealBox>
                    <RouterLink
                      to={postPath(post.slug)}
                      className="blog-card"
                      display="block"
                      color="inherit"
                      textDecoration="none"
                    >
                      <Box className="blog-cover" aspectRatio="3 / 2">
                        <img
                          src={post.thumbnail ?? post.cover}
                          alt=""
                          loading="lazy"
                        />
                      </Box>
                      <Stack gap="10px" pt="20px">
                        <PageMeta
                          items={[
                            post.category,
                            <time key="date" dateTime={post.date}>
                              {formatPostDateShort(post.date)}
                            </time>,
                          ]}
                        />
                        <CardHeading
                          className="blog-card-title"
                          {...brandTypeStyle("h5")}
                          color={brandSemantic["primary-text"]}
                          css={{ textWrap: "balance" }}
                        >
                          {post.title}
                        </CardHeading>
                      </Stack>
                    </RouterLink>
                  </RevealBox>
                </GridCol>
              ))}
            </Grid12>
          </RevealGroup>
        </Section>
      </chakra.main>
      <SiteFooter />
    </>
  );
};
