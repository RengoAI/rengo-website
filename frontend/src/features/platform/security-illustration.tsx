import { CanvasFill } from "@/components/site/canvas/canvas-fill";
import { drawOfferingArt } from "@/components/site/canvas/offering-art";
import { useStaticCanvas } from "@/components/site/canvas/use-static-canvas";
import { drawSecurity, type Safeguard } from "./security-art";
import { INK_BG } from "@/components/site/site-constants";
import { Box } from "@chakra-ui/react";
import type { LucideIcon } from "lucide-react";

const OriginalIcon = ({ icon: Icon }: { icon: LucideIcon }) => (
  <Box
    aspectRatio={1.6}
    bg={INK_BG}
    borderRadius="6px"
    display="grid"
    placeItems="center"
    bgImage="radial-gradient(ellipse at center, #172b47, transparent 73%)"
    color="sky"
    css={{
      "& svg": {
        maskImage: "radial-gradient(circle, black 41%, transparent 55%)",
        maskSize: "3.125% 3.125%",
      },
    }}
  >
    <Icon aria-hidden width="40%" height="64%" strokeWidth={1.85} />
  </Box>
);

export type ArtStyle = "Current" | "Symbols" | "Abstract";

export const SecurityIllustration = ({
  icon,
  kind,
  style,
  light,
}: {
  icon: LucideIcon;
  kind: Safeguard;
  style: ArtStyle;
  light: boolean;
}) => {
  const canvas = useStaticCanvas((ctx, w, h) =>
    drawOfferingArt(ctx, w, h, (c) =>
      drawSecurity(c, kind, style === "Symbols"),
    ),
  );
  if (style === "Current") return <OriginalIcon icon={icon} />;
  return (
    <Box
      position="relative"
      isolation="isolate"
      overflow="hidden"
      aspectRatio={1.6}
      bg={light ? "site.bg.haze" : "#131e31"}
      borderRadius="6px"
      bgImage={
        light
          ? undefined
          : "radial-gradient(ellipse at center, #4b76a32b, transparent 70%)"
      }
    >
      <CanvasFill
        ref={canvas}
        filter={
          light ? "invert(1) hue-rotate(180deg) saturate(0.68)" : undefined
        }
        mixBlendMode={light ? "multiply" : "normal"}
      />
    </Box>
  );
};
