import { spring } from "@/motion/tokens";
import { useHoverCapable } from "@/motion/use-hover-capable";
import { useMotionEnabled } from "@/motion/use-motion-enabled";
import {
  motion,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from "motion/react";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";

/** Card lift on hover; a plain div without motion or on touch-only devices. */
export const HoverLift = ({
  children,
  lift = 6,
  ...rest
}: HTMLMotionProps<"div"> & { lift?: number }) => {
  const enabled = useMotionEnabled();
  const canHover = useHoverCapable();
  if (!enabled || !canHover)
    return <div {...(rest as object)}>{children as ReactNode}</div>;
  return (
    <motion.div
      whileHover={{ y: -lift }}
      whileTap={{ y: -lift / 2 }}
      transition={spring}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

/**
 * Pulls its content toward the pointer; wrap a button or link. Inert without
 * motion or on touch-only devices.
 */
export const Magnetic = ({
  children,
  strength = 0.3,
}: {
  children: ReactNode;
  strength?: number;
}) => {
  const enabled = useMotionEnabled();
  const canHover = useHoverCapable();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  if (!enabled || !canHover)
    return <div style={{ display: "inline-block" }}>{children}</div>;
  const move = (e: PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      style={{ x, y, display: "inline-block" }}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
};

/**
 * Link whose underline draws in from the left on hover and on keyboard
 * focus, with an outline on keyboard focus. Only the underline transforms, so
 * the outline (on the link itself) is never clipped.
 */
export const UnderlineLink = ({
  children,
  style,
  onFocus,
  onBlur,
  ...rest
}: Omit<HTMLMotionProps<"a">, "children"> & { children: ReactNode }) => {
  const enabled = useMotionEnabled();
  const canHover = useHoverCapable();
  const [hovered, setHovered] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const active = (hovered && canHover) || focusVisible;
  return (
    <motion.a
      {...rest}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={(e) => {
        setFocusVisible(e.currentTarget.matches(":focus-visible"));
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocusVisible(false);
        onBlur?.(e);
      }}
      style={{
        position: "relative",
        display: "inline-block",
        outline: focusVisible ? "2px solid currentColor" : "none",
        outlineOffset: 4,
        ...style,
      }}
    >
      {children}
      <motion.span
        aria-hidden
        initial={false}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={
          enabled
            ? { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
            : { duration: 0 }
        }
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: -2,
          height: 1,
          background: "currentColor",
          transformOrigin: "left",
        }}
      />
    </motion.a>
  );
};
