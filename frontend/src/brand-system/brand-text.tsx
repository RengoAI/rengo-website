import {
  BrandTone,
  brandTypeStyle,
  BrandTypeVariant,
} from "@/brand-system/typography";
import { Text, TextProps } from "@chakra-ui/react";

export type BrandTextProps = Omit<TextProps, "textStyle" | "variant"> & {
  variant: BrandTypeVariant;
  /** The background the text sits on: dark sets GT Canon Light and Geist 350. */
  tone?: BrandTone;
};

/** Text set in one step of the brand system's web type scale. */
export const BrandText = ({
  variant,
  tone = "light",
  ...props
}: BrandTextProps) => <Text {...brandTypeStyle(variant, tone)} {...props} />;
