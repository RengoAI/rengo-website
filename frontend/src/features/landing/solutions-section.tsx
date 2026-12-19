import { Section } from "@/components/layout/section";
import { photos, type SitePhoto } from "@/components/site/photos";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box, chakra, Text } from "@chakra-ui/react";
import { useEffect, useRef } from "react";

const SOLUTIONS: { title: string; photo: SitePhoto }[] = [
  { title: "Value Creation", photo: photos.valueCreation },
  { title: "Portfolio Management", photo: photos.portfolioManagement },
  { title: "Investor Relations", photo: photos.investorRelations },
  { title: "Legal & Compliance", photo: photos.legalCompliance },
];

export const SolutionsSection = () => {
  const list = useRef<HTMLUListElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !list.current) return;

    const row = list.current;
    const fades = Array.from(row.children, (card, index) => {
      const fade = card.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 1200,
        delay: 600 + index * 150,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "backwards",
      });
      fade.pause();
      return fade;
    });
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        fades.forEach((fade) => fade.play());
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    observer.observe(row);
    return () => {
      observer.disconnect();
      fades.forEach((fade) => fade.cancel());
    };
  }, [reduced]);

  return (
    <Section bg="site.bg.surface" pb="0">
      <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.strong">
        Bringing AI to the heart of your business
      </Text>
      <chakra.ul
        ref={list}
        display="grid"
        gridTemplateColumns={{
          base: "1fr",
          md: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        }}
        mt={{ base: "16px", md: "40px" }}
        columnGap="20px"
        rowGap="32px"
      >
        {SOLUTIONS.map(({ title, photo }) => (
          <Box
            as="li"
            key={photo.src}
            isolation="isolate"
            position="relative"
            overflow="hidden"
            borderRadius="10px"
            aspectRatio="329 / 397"
          >
            <chakra.img
              src={photo.src}
              alt=""
              loading="lazy"
              position="absolute"
              inset="0"
              w="full"
              h="full"
              objectFit="cover"
              objectPosition={photo.position ?? "center"}
            />
            <Box
              aria-hidden
              position="absolute"
              inset="0"
              top="auto"
              h="45%"
              bgImage="linear-gradient(180deg, transparent, rgb(44 43 49 / 70%))"
              pointerEvents="none"
            />
            <Text
              as="h3"
              position="absolute"
              insetInline="clamp(16px, 50% - 110px, 22px)"
              bottom="17px"
              fontSize="22px"
              fontWeight={350}
              lineHeight="26px"
              letterSpacing="-0.12px"
              color="site.fg.onDark"
            >
              {title}
            </Text>
          </Box>
        ))}
      </chakra.ul>
    </Section>
  );
};
