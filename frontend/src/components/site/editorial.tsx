import { chakra } from "@chakra-ui/react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import type { ReactNode } from "react";
import "./editorial.css";

type EditorialProps = {
  title: ReactNode;
  articleProse?: boolean;
  description?: string;
  meta: [ReactNode, ReactNode];
  image: ReactNode;
  children: ReactNode;
};

export const Editorial = ({
  title,
  articleProse = false,
  description,
  meta,
  image,
  children,
}: EditorialProps) => (
  <>
    <SiteNav />
    <main id="main" className="editorial">
      <article>
        <header>
          <div className="editorial-meta">
            {meta[0]}
            <span aria-hidden>|</span>
            {meta[1]}
          </div>
          <chakra.h1 textStyle="site.editorialTitle">{title}</chakra.h1>
          {description && (
            <chakra.p textStyle="body.md" color="site.fg">
              {description}
            </chakra.p>
          )}
        </header>
        <div
          className={
            articleProse
              ? "editorial-cover editorial-cover--article"
              : "editorial-cover"
          }
        >
          {image}
        </div>
        <div className="editorial-reading-area">
          <chakra.div
            className="editorial-body"
            css={{
              "& > :is(p, ul, ol)": {
                textStyle: articleProse ? "site.prose" : "body.md",
              },
            }}
          >
            {children}
          </chakra.div>
        </div>
      </article>
    </main>
    <SiteFooter />
  </>
);
