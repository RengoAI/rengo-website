import { brandColor as c, BrandText, brandSpace, Button } from "@/brand-system";
import { canon, Text } from "@/features/brand-site/shared";
import { Magnetic } from "@/motion";
import { Flex, Stack } from "@chakra-ui/react";

/**
 * The site hero's copy (title, description and "Book a call") in paper on
 * the lab's dark stage, to preview the particle graphics as a real hero.
 *
 * On desktop it fills the stage's top 787px, as in the 847px hero; below that
 * it stacks at the top of the stage.
 */
export const HeroContent = () => (
  <Flex
    data-motion-part="hero-content"
    position="absolute"
    top="0"
    left="0"
    right="0"
    h={{ lg: "787px" }}
    direction={{ base: "column", lg: "row" }}
    align={{ base: "flex-start", lg: "center" }}
    justify={{ base: "flex-start", lg: "space-between" }}
    gap={{ base: "32px", lg: "0" }}
    pt="136px"
    pb={{ base: "0", lg: "112px" }}
    px={brandSpace.margin}
    color={c.neutral.paper}
  >
    <Text
      {...canon(300)}
      fontSize="36px"
      lineHeight="1.02"
      w={{ base: "full", lg: "415px" }}
      maxW="full"
    >
      AI transformation, grounded in your data
    </Text>
    <Stack
      gap={brandSpace.gap.lg}
      align="flex-start"
      w={{ base: "full", lg: "auto" }}
    >
      <BrandText variant="bodyMd" color={c.neutral.paper} w="400px" maxW="full">
        We build the data layer that enables AI to learn from and act on your
        organization’s knowledge.
      </BrandText>
      <Flex gap="12px" wrap="wrap">
        <Magnetic>
          <Button variant="secondary" size="sm">
            Book a call
          </Button>
        </Magnetic>
      </Flex>
    </Stack>
  </Flex>
);
