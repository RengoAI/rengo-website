import { Section } from "@/components/layout/section";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box, Image, SimpleGrid, Text } from "@chakra-ui/react";
import { useEffect, useRef } from "react";

const SOLUTIONS = [
  {
    title: "Operational Value Creation",
    photo: "value-creation",
    position: "89% center",
  },
  { title: "Portfolio Management", photo: "portfolio-management" },
  { title: "Investor Relations", photo: "investor-relations" },
  {
    title: "Legal & Compliance",
    photo: "legal-compliance",
    position: "center 55%",
  },
];

export const SolutionsSection = () => {
  const grid = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !grid.current) return;

    // Stagger only cards arriving together, so a single mobile card never waits.
    const observer = new IntersectionObserver((entries) => {
      let delay = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.animate(
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 650, delay, easing: "ease-out", fill: "backwards" },
        );
        delay += 90;
      }
    });
    for (const card of grid.current.children) observer.observe(card);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <Section bg="site.bg.surface">
      <Text as="h2" {...SECTION_TITLE} color="site.fg.heading">
        Built for fund managers{" "}
        <Box as="span" color="site.highlight">
          and operators
        </Box>
      </Text>
      <SimpleGrid
        as="ul"
        ref={grid}
        columns={{ base: 1, md: 2, lg: 4 }}
        mt={{ base: "32px", lg: "56px" }}
        gap="gridGutter"
      >
        {SOLUTIONS.map(({ title, photo, position }) => (
          <Box
            as="li"
            key={photo}
            position="relative"
            overflow="hidden"
            borderRadius="10px"
            bg="overview.navyDeep"
            minH={{ base: "220px", md: "260px" }}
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
            <Text
              as="h3"
              position="relative"
              w="full"
              pt="96px"
              px="24px"
              pb="24px"
              bgImage="linear-gradient(transparent, rgba(9, 25, 43, 0.72) 65%, rgba(9, 25, 43, 0.85))"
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
        ))}
      </SimpleGrid>
    </Section>
  );
};
