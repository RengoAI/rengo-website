import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import type { ReactNode } from "react";
import { Link } from "react-router";
import "@fontsource-variable/inter";
import "./editorial.css";

type EditorialProps = {
  title: string;
  description?: string;
  meta: [ReactNode, ReactNode];
  image: string;
  back: { to: string; label: string };
  children: ReactNode;
};

export const Editorial = ({
  title,
  description,
  meta,
  image,
  back,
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
        <img src={image} alt="" />
        <div className="editorial-body">
          {children}
          <Link to={back.to}>{back.label}</Link>
        </div>
      </article>
    </main>
    <SiteFooter />
  </>
);
