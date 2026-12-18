import { duration, ease, stagger, viewportDefaults } from "@/motion/tokens";
import { useMotionEnabled } from "@/motion/use-motion-enabled";
import { motion, type HTMLMotionProps, type Variants } from "motion/react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const itemVariants = (distance: number): Variants => ({
  hidden: { opacity: 0, y: distance },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: ease.out },
  },
});

type RevealProps = Omit<
  HTMLMotionProps<"div">,
  "variants" | "initial" | "animate"
> & {
  /** Delay in seconds, for ordering siblings by hand. */
  delay?: number;
  /** Pixels travelled upward while fading in. */
  distance?: number;
  /** Reveal on mount (hero) instead of on scroll. */
  immediate?: boolean;
};

/** Fades and lifts its children in; no motion for reduced-motion visitors. */
export const Reveal = ({
  delay = 0,
  distance = 24,
  immediate,
  children,
  ...rest
}: RevealProps) => {
  const enabled = useMotionEnabled();
  if (!enabled) return <div {...(rest as object)}>{children as ReactNode}</div>;
  const variants = itemVariants(distance);
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      {...(immediate
        ? { animate: "shown" }
        : { whileInView: "shown", viewport: viewportDefaults })}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

const InGroup = createContext(false);

/**
 * Staggers its <RevealItem> descendants in when the element it sits in
 * (its parent, e.g. a brand <Section>) scrolls into view. It renders no
 * layout of its own (`display: contents`), so it composes with any layout
 * element instead of replacing it:
 *
 *   <Section name="use-cases">
 *     <RevealGroup>
 *       <RevealItem><SectionHeader ... /></RevealItem>
 *       <RevealItem><Surface ... /></RevealItem>
 *     </RevealGroup>
 *   </Section>
 */
export const RevealGroup = ({
  gap = stagger.base,
  children,
}: {
  /** Seconds between each <RevealItem>. */
  gap?: number;
  children: ReactNode;
}) => {
  const enabled = useMotionEnabled();
  const marker = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const host = marker.current?.parentElement;
    if (!enabled || !host) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { rootMargin: viewportDefaults.margin },
    );
    io.observe(host);
    return () => io.disconnect();
  }, [enabled]);

  if (!enabled) return children;
  return (
    <InGroup.Provider value>
      <motion.div
        ref={marker}
        style={{ display: "contents" }}
        initial="hidden"
        animate={shown ? "shown" : "hidden"}
        variants={{
          hidden: {},
          shown: { transition: { staggerChildren: gap } },
        }}
      >
        {children}
      </motion.div>
    </InGroup.Provider>
  );
};

/**
 * One piece of a <RevealGroup> (revealed in its stagger). Outside a group it
 * reveals itself when scrolled to. The wrapper is a plain div: pass `style`
 * (e.g. height: "100%" in a grid) to keep layouts intact.
 */
export const RevealItem = ({
  distance = 24,
  children,
  ...rest
}: Omit<RevealProps, "delay" | "immediate">) => {
  const enabled = useMotionEnabled();
  const grouped = useContext(InGroup);
  if (!enabled) return <div {...(rest as object)}>{children as ReactNode}</div>;
  return (
    <motion.div
      variants={itemVariants(distance)}
      {...(grouped
        ? {}
        : {
            initial: "hidden",
            whileInView: "shown",
            viewport: viewportDefaults,
          })}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
