import { SoftFocusPhoto } from "@/components/site/photo-finish";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { formatPostDateShort, postPath, POSTS } from "@/features/blog/posts";
import { useState } from "react";
import { Link } from "react-router";
import "@fontsource-variable/inter";
import "@/components/site/editorial.css";
import "./blog.css";

const categories = [...new Set(POSTS.map((post) => post.category))];

export const BlogIndexPage = () => {
  const [category, setCategory] = useState("");
  const featured = POSTS[0];
  return (
    <>
      <SiteNav />
      <main id="main" className="blog">
        <Link className="blog-feature" to={postPath(featured.slug)}>
          <SoftFocusPhoto photo={featured.cover} />
          <div className="blog-feature-copy">
            <time dateTime={featured.date}>
              {formatPostDateShort(featured.date)}
            </time>
            <h1>{featured.title}</h1>
            <p>{featured.summary}</p>
          </div>
        </Link>
        <h2>All Posts</h2>
        <div className="blog-filter">
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <ul>
          {POSTS.filter((post) => !category || post.category === category).map(
            (post) => (
              <li key={post.slug}>
                <Link to={postPath(post.slug)}>
                  <SoftFocusPhoto photo={post.cover} loading="lazy" />
                  <h3>{post.title}</h3>
                  <time dateTime={post.date}>
                    {formatPostDateShort(post.date)}
                  </time>
                </Link>
              </li>
            ),
          )}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
};
