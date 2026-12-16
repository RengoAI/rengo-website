import { brandSemantic, brandSpace, BrandText } from "@/brand-system";
import { Box, Flex, Stack } from "@chakra-ui/react";
import React from "react";

/** Pieces every design-system tab shares. */

export const INK = brandSemantic["primary-text"];
export const MUTED = brandSemantic["secondary-text"];
export const RULE = brandSemantic["hairline-divider"];

/** A tab's title and one-line description. */
export const TabIntro = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <Stack gap="8px" maxW="640px">
    <BrandText variant="h3" color={INK}>
      {title}
    </BrandText>
    <BrandText variant="bodyMd" color={MUTED}>
      {children}
    </BrandText>
  </Stack>
);

/** A labelled row: name and notes on the left, content on the right. */
export const Row = ({
  title,
  notes,
  children,
}: {
  title: React.ReactNode;
  notes?: React.ReactNode[];
  children: React.ReactNode;
}) => (
  <Flex
    borderTopWidth="1px"
    borderColor={RULE}
    pt={brandSpace.gap.lg}
    gap={{ base: brandSpace.gap.sm, md: brandSpace.gap.lg }}
    direction={{ base: "column", md: "row" }}
  >
    <Box w={{ base: "full", md: "220px" }} flexShrink={0}>
      <BrandText variant="h5" color={INK}>
        {title}
      </BrandText>
      {notes?.map((note, i) => (
        <BrandText key={i} variant="captionSm" color={MUTED}>
          {note}
        </BrandText>
      ))}
    </Box>
    <Box flex="1" minW="0">
      {children}
    </Box>
  </Flex>
);

/** Small spaced caption naming a demo ("variant=primary"). */
export const DemoLabel = ({ children }: { children: React.ReactNode }) => (
  <BrandText variant="captionSm" color={MUTED}>
    {children}
  </BrandText>
);
