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

type SoftFocusPhotoProps = Pick<
  ComponentProps<"img">,
  "loading" | "fetchPriority"
> & {
  photo: SitePhoto;
  behindTitle?: boolean;
};

export const SoftFocusPhoto = ({
  photo,
  behindTitle = false,
  ...imageProps
}: SoftFocusPhotoProps) => (
  <Box
    className="soft-focus-photo"
    position={behindTitle ? "absolute" : "relative"}
    inset={behindTitle ? 0 : undefined}
    isolation="isolate"
    overflow="hidden"
    bg={photo.background ?? "#131e31"}
    pointerEvents="none"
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
      objectPosition={photo.position}
      filter={{
        base: "blur(0.45px) saturate(0.65) brightness(1.1)",
        md: "blur(clamp(0.9px, 0.102vw, 1.5px)) saturate(0.59)",
      }}
      opacity={{
        base: (photo.opacity ?? 0.69) + 0.1,
        md: photo.opacity ?? 0.69,
      }}
      transform="scale(1.055)"
      css={{
        maskImage: behindTitle
          ? "linear-gradient(180deg, black 32%, rgba(0,0,0,0.86) 55%, rgba(0,0,0,0.28) 89%, transparent)"
          : undefined,
      }}
    />
    <Box
      position="absolute"
      inset={0}
      backdropFilter={{
        base: "blur(clamp(5px, 1.6vw, 10px))",
        md: "blur(clamp(14px, 1.25vw, 18px))",
      }}
      css={{
        maskImage: `radial-gradient(ellipse 68% 67% at ${photo.focus}, transparent 4%, rgba(0,0,0,0.54) 34%, black 76%)`,
      }}
    />
    <PhotoFinish />
  </Box>
);
