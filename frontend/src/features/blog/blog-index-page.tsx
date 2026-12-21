import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import {
  formatPostDateShort,
  postPath,
  type Post,
  POSTS,
} from "@/features/blog/posts";
import { createListCollection, Select, chakra } from "@chakra-ui/react";
import { ChevronDown, Check } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import "@/components/site/editorial.css";
import "./blog.css";

const categories = createListCollection({
  items: [
    { label: "All categories", value: "all" },
    ...Array.from(new Set(POSTS.map((post) => post.category)), (name) => ({
      label: name,
      value: name,
    })),
  ],
});

const PostMeta = ({ post }: { post: Post }) => (
  <div className="blog-meta">
    {post.category}
    <span aria-hidden />
    <time dateTime={post.date}>{formatPostDateShort(post.date)}</time>
  </div>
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
      <main id="main" className="blog">
        {all && (
          <Link className="blog-feature" to={postPath(featured.slug)}>
            <img src={featured.cover} alt="" />
            <div className="blog-feature-copy">
              <PostMeta post={featured} />
              <chakra.h1 textStyle="site.listingFeature">
                {featured.title}
              </chakra.h1>
              <chakra.p
                textStyle="body.md"
                fontWeight={350}
                lineHeight="22px"
                color="site.fg"
              >
                {featured.summary}
              </chakra.p>
            </div>
          </Link>
        )}
        <Heading textStyle="site.listingSection">All Posts</Heading>
        <div ref={filter} className="blog-filter">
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
        </div>
        <ul>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link to={postPath(post.slug)}>
                <img src={post.thumbnail ?? post.cover} alt="" loading="lazy" />
                <PostMeta post={post} />
                <CardHeading textStyle="site.subheading">
                  {post.title}
                </CardHeading>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
};
