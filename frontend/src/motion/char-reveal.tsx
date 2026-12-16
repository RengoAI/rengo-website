import { duration, ease, viewportDefaults } from "@/motion/tokens";
import { useMotionEnabled } from "@/motion/use-motion-enabled";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** A stable 0–1 value per character, so the order is scattered but fixed. */
const scatter = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const visuallyHidden = {
  position: "absolute",
  width: "1px",
  height: "1px",
  margin: "-1px",
  padding: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
} as const;

/**
 * Text that fades in one character at a time, in a scattered order, as on
 * withnative.com: opacity only, so nothing moves and the layout never shifts.
 * Renders inline (a span), so it goes inside the element that sets the type.
 *
 * It reveals each time it scrolls into view, and resets only once wholly off
 * screen, so it never visibly blinks out.
 *
 * Words stay whole: each is a no-wrap inline block, with plain spaces
 * between them for the line breaks. Screen readers get the text once, from
 * a visually hidden copy; the split characters are aria-hidden. Under
 * reduced motion it is the plain text.
 */
export const CharReveal = ({ text }: { text: string }) => {
  const enabled = useMotionEnabled();
  const ref = useRef<HTMLSpanElement>(null);
  // Shown on entering the reveal's usual viewport; hidden once off screen.
  const entered = useInView(ref, { margin: viewportDefaults.margin });
  const onScreen = useInView(ref);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (entered) setShown(true);
    else if (!onScreen) setShown(false);
  }, [entered, onScreen]);
  if (!enabled) return <span>{text}</span>;

  let index = 0;
  const words = text.split(" ");
  return (
    <span>
      <span style={visuallyHidden}>{text}</span>
      <motion.span
        ref={ref}
        aria-hidden
        initial="hidden"
        animate={shown ? "shown" : "hidden"}
      >
        {words.map((word, w) => (
          <span key={w}>
            <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {[...word].map((char) => {
                const i = index++;
                return (
                  <motion.span
                    key={i}
                    variants={{
                      // Instant, as a replay resets only off screen.
                      hidden: { opacity: 0, transition: { duration: 0 } },
                      shown: {
                        opacity: 1,
                        transition: {
                          duration: duration.base,
                          ease: ease.out,
                          delay: scatter(i) * duration.slow,
                        },
                      },
                    }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </span>
  );
};
