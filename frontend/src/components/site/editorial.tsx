import { SoftFocusPhoto } from "@/components/site/photo-finish";
import type { SitePhoto } from "@/components/site/photos";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "./editorial.css";

type EditorialProps = {
  title: string;
  description?: string;
  meta: [ReactNode, ReactNode];
  image: SitePhoto;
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
        <SoftFocusPhoto photo={image} />
        <div className="editorial-body">{children}</div>
      </article>
    </main>
    <SiteFooter />
  </>
);
