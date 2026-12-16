/**
 * Review comments pinned to page sections, shown by `ReviewOverlay`.
 *
 * A comment names its page by path and its section by anchor. The anchor
 * matches an element's `data-review` attribute first, then a brand
 * `Section`'s `name` (which `Section` renders as `data-motion`), so comments
 * follow the section through layout changes. To comment on part of a page
 * that has no named section, add `data-review="<anchor>"` to its element.
 *
 * Adding a comment means adding an entry here; the overlay needs no change.
 */
export type ReviewComment = {
  /** Unique across the file. */
  id: string;
  /** The page's path, e.g. `/platform`. */
  page: string;
  /** The `data-review` value or `Section` name the comment is pinned to. */
  section: string;
  /** How the section is named in the list and callouts. */
  sectionLabel: string;
  text: string;
};

export const REVIEW_COMMENTS: ReviewComment[] = [
  {
    id: "platform-hero",
    page: "/platform",
    section: "hero",
    sectionLabel: "Hero · Data intelligence platform",
    text: "Hero visual design is WIP.",
  },
  {
    id: "platform-layers",
    page: "/platform",
    section: "layers",
    sectionLabel: "4 layers graphic",
    text: "This graphic is not on brand, building out something with a blur gradient instead.",
  },
  {
    id: "platform-how-we-work",
    page: "/platform",
    section: "how-we-work",
    sectionLabel: "How we work",
    text: "Need feedback on copywriting.",
  },
  {
    id: "value-creation-hero",
    page: "/value-creation",
    section: "hero",
    sectionLabel: "Hero",
    text: "Visual design WIP.",
  },
  {
    id: "value-creation-work-behind",
    page: "/value-creation",
    section: "use-cases",
    sectionLabel: "The work behind value creation",
    text: "Need copywriting feedback.",
  },
];

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

/** The comments on one page, in the file's order. */
export const commentsForPage = (pathname: string) =>
  REVIEW_COMMENTS.filter((c) => normalize(c.page) === normalize(pathname));
