import { INK_BG } from "@/components/site/site-constants";
import { Box } from "@chakra-ui/react";
import type { LucideIcon } from "lucide-react";

export const SecurityIllustration = ({ icon: Icon }: { icon: LucideIcon }) => (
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
