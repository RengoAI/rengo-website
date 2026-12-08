import { duration, ease } from "@/motion";
import { chakra, HTMLChakraProps } from "@chakra-ui/react";
import React, { forwardRef } from "react";
import { brandColor as c, brandSemantic } from "./colors";
import { brandFonts } from "./typography";

const SIZES = {
  /** 24px tall. */
  sm: { h: "24px", px: "10px", fontSize: "14px", lineHeight: "16px" },
  /** 32px tall. */
  lg: { h: "32px", px: "16px", fontSize: "15px", lineHeight: "20px" },
} as const;

const VARIANTS = {
  /** Solid void, for light grounds. */
  primary: {
    bg: c.blue.void,
    color: c.neutral.paper,
    hoverBg: c.neutral.noir,
  },
  /** Paper white, for dark grounds. */
  secondary: {
    bg: c.neutral.paper,
    color: c.blue.void,
    hoverBg: c.neutral.white,
  },
} as const;

export type ButtonSize = keyof typeof SIZES;
export type ButtonVariant = keyof typeof VARIANTS;

type OwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  /** Renders an `<a>` with this destination instead of a `<button>`. */
  href?: string;
  /**
   * Another element or component to render as, e.g. react-router's `Link`
   * (pass its props, such as `to`, alongside).
   */
  as?: React.ElementType;
  /** For `as` components that route, e.g. react-router's `Link`. */
  to?: string;
};

export type ButtonProps = Omit<HTMLChakraProps<"button">, keyof OwnProps> &
  OwnProps &
  Pick<HTMLChakraProps<"a">, "target" | "rel">;

const transition = (prop: string) =>
  `${prop} ${duration.fast}s cubic-bezier(${ease.out.join(", ")})`;

/**
 * The site's button. A `<button>` by default (`type="button"` unless given),
 * an `<a>` when given `href`, or any element via `as`. Disabled links get
 * `aria-disabled`, leave the tab order and swallow clicks, since an anchor
 * has no `disabled` attribute.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "lg",
      disabled = false,
      href,
      as,
      type,
      onClick,
      children,
      ...props
    },
    ref,
  ) => {
    const v = VARIANTS[variant];
    const isNativeButton = !as && !href;
    const element = as ?? (href ? "a" : "button");

    const stateProps = isNativeButton
      ? { type: type ?? "button", disabled }
      : {
          href: disabled ? undefined : href,
          "aria-disabled": disabled || undefined,
          tabIndex: disabled ? -1 : undefined,
        };

    return (
      <chakra.button
        ref={ref}
        as={element}
        display="inline-flex"
        alignItems="center"
        justifyContent="center"
        flexShrink={0}
        whiteSpace="nowrap"
        rounded="4px"
        fontFamily={brandFonts.sans}
        fontWeight={400}
        textDecoration="none"
        cursor="pointer"
        bg={v.bg}
        color={v.color}
        {...SIZES[size]}
        transition={[transition("background-color"), transition("color")].join(
          ", ",
        )}
        _hover={{ bg: v.hoverBg }}
        _focusVisible={{
          outline: `2px solid ${brandSemantic["link-button"]}`,
          outlineOffset: "2px",
        }}
        _disabled={{ opacity: 0.4, cursor: "not-allowed", bg: v.bg }}
        css={{
          "&[aria-disabled=true]": {
            opacity: 0.4,
            cursor: "not-allowed",
            background: v.bg,
          },
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        }}
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
          if (disabled) {
            e.preventDefault();
            return;
          }
          onClick?.(e);
        }}
        {...stateProps}
        {...props}
      >
        {children}
      </chakra.button>
    );
  },
);
Button.displayName = "Button";
