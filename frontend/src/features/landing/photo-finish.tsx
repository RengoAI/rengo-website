import { INK_BG } from "@/components/site/site-constants";
import { GRAIN_TILE } from "@/components/site/site-styles";
import { Box } from "@chakra-ui/react";

// In an isolated card, lighten lifts only the shadows toward ink.
export const PhotoFinish = () => (
  <Box
    position="absolute"
    inset={0}
    pointerEvents="none"
    _before={{
      content: '""',
      position: "absolute",
      inset: 0,
      bg: INK_BG,
      mixBlendMode: "lighten",
      opacity: 0.8,
    }}
    _after={{
      content: '""',
      position: "absolute",
      inset: 0,
      bgImage: GRAIN_TILE,
      bgSize: "200px 200px",
      opacity: 0.08,
    }}
  />
);
