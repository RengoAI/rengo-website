import { GRAIN_TILE } from "@/components/site/site-styles";
import { Box, Image, Text } from "@chakra-ui/react";

const photos = {
  "value-creation": { position: "62% center", focus: "39% 26%" },
  "portfolio-management": { position: "center", focus: "32% 57%" },
  "investor-relations": { position: "center", focus: "47% 50%" },
  "legal-compliance": { position: "center 55%", focus: "53% 42%" },
};

// The focal point is relative to the visible crop of each photo.
export const PhotoCard = ({
  photo,
  title,
  compact = false,
}: {
  photo: keyof typeof photos;
  title: string;
  compact?: boolean;
}) => {
  const { position, focus } = photos[photo];
  return (
    <Box
      position="relative"
      overflow="hidden"
      borderRadius="10px"
      bg="site.fg.strong"
      aspectRatio={1}
      display="flex"
      alignItems="flex-end"
    >
      <Image
        src={`/img/rebrand/use-case-${photo}.webp`}
        alt=""
        loading="lazy"
        position="absolute"
        inset={0}
        w="full"
        h="full"
        objectFit="cover"
        objectPosition={position}
        filter="saturate(0.65)"
      />
      <Box
        position="absolute"
        inset={0}
        backdropFilter="blur(4px)"
        css={{
          maskImage: `radial-gradient(circle at ${focus}, transparent 18%, black 65%)`,
        }}
      />
      <Box
        position="absolute"
        inset={0}
        bgImage={GRAIN_TILE}
        bgSize="200px 200px"
        opacity={0.08}
      />

      <Text
        as="h3"
        position="relative"
        w="full"
        pt={compact ? "80px" : "96px"}
        px={compact ? "20px" : "24px"}
        pb={compact ? "20px" : "24px"}
        bgImage="linear-gradient(transparent, rgba(0, 0, 0, 0.72) 65%, rgba(0, 0, 0, 0.85))"
        fontFamily="body"
        fontSize="22px"
        fontWeight="300"
        lineHeight="1.1"
        letterSpacing="-0.035em"
        textWrap="balance"
        color="site.fg.onDark"
      >
        {title}
      </Text>
    </Box>
  );
};
