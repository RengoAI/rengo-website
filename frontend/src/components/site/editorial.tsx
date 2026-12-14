import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "./editorial.css";

type EditorialProps = {
  title: string;
  description?: string;
  meta: [ReactNode, ReactNode];
  image: ReactNode;
  children: ReactNode;
};

export const Editorial = ({
  title,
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
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </header>
        <div className="editorial-cover">{image}</div>
        <div className="editorial-reading-area">
          <div className="editorial-body">{children}</div>
        </div>
      </article>
    </main>
    <SiteFooter />
  </>
);
