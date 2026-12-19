import { INK_BG } from "@/components/site/site-constants";
import { GRAIN_TILE } from "@/components/site/site-styles";
import type { SitePhoto } from "@/components/site/photos";
import { Box, Image } from "@chakra-ui/react";
import type { ComponentProps } from "react";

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

type PagePhotoProps = Pick<
  ComponentProps<"img">,
  "loading" | "fetchPriority"
> & {
  photo: SitePhoto;
};

export const PagePhoto = ({ photo, ...imageProps }: PagePhotoProps) => (
  <Box
    className="page-photo"
    position="relative"
    overflow="hidden"
    bg={photo.background ?? "#d6d6d6"}
  >
    <Image
      {...imageProps}
      src={photo.src}
      alt=""
      position="absolute"
      inset={0}
      w="full"
      h="full"
      objectFit="cover"
      objectPosition={photo.position ?? photo.focus}
    />
  </Box>
);
