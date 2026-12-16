import { Section } from "@/components/layout/section";
import { photos, type SitePhoto } from "@/components/site/photos";
import { SECTION_TITLE } from "@/components/site/site-styles";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box, chakra, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SOLUTIONS: { title: string; photo: SitePhoto }[] = [
  { title: "Value Creation", photo: photos.valueCreation },
  { title: "Portfolio Management", photo: photos.portfolioManagement },
  { title: "Investor Relations", photo: photos.investorRelations },
  { title: "Legal & Compliance", photo: photos.legalCompliance },
];

export const SolutionsSection = () => {
  const list = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const row = list.current;
    if (!row) return;
    const update = () => {
      setAtStart(row.scrollLeft <= 1);
      setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 1);
    };
    const resize = new ResizeObserver(update);
    resize.observe(row);
    row.addEventListener("scroll", update);
    return () => {
      resize.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  const scrollCards = (direction: number) => {
    const row = list.current;
    if (!row) return;
    const [first, second] = row.children;
    const step =
      second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    row.scrollBy({
      left: direction * step,
      behavior: reduced ? "instant" : "smooth",
    });
  };

  useEffect(() => {
    if (reduced || !list.current) return;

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
    for (const card of list.current.children) observer.observe(card);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <Section bg="site.bg.surface" pb="0">
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap="12px"
      >
        <Text as="h2" {...SECTION_TITLE} maxW="full" color="site.fg.strong">
          Bringing AI to the heart of your business
        </Text>
        <Box display="flex" ml="auto" gap="8px">
          {[
            {
              label: "Previous solution",
              icon: ArrowLeft,
              direction: -1,
              disabled: atStart,
            },
            {
              label: "Next solution",
              icon: ArrowRight,
              direction: 1,
              disabled: atEnd,
            },
          ].map(({ label, icon: Icon, direction, disabled }) => (
            <chakra.button
              key={label}
              type="button"
              aria-label={label}
              disabled={disabled}
              onClick={() => scrollCards(direction)}
              boxSize="40px"
              borderRadius="full"
              display="grid"
              placeItems="center"
              bg="site.bg.footer"
              color="site.fg"
              cursor="pointer"
              _disabled={{ opacity: 0.35, cursor: "default" }}
            >
              <Icon size={19} strokeWidth={1.5} aria-hidden />
            </chakra.button>
          ))}
        </Box>
      </Box>
      <chakra.ul
        ref={list}
        display="flex"
        overflowX="auto"
        scrollSnapType="x mandatory"
        css={{ scrollbarWidth: "none" }}
        mt={{ base: "16px", md: "40px" }}
        gap="gridGutter"
      >
        {SOLUTIONS.map(({ title, photo }) => (
          <Box
            as="li"
            key={photo.src}
            isolation="isolate"
            position="relative"
            overflow="hidden"
            borderRadius="10px"
            flex="none"
            w="min(92%, clamp(330px, 34vw, 480px))"
            minW="min(100%, 280px)"
            aspectRatio={1}
            scrollSnapAlign="start"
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
              insetInline="clamp(16px, 50% - 119px, 22px)"
              bottom="17px"
              whiteSpace="nowrap"
              fontSize="24px"
              fontWeight={400}
              lineHeight="1.1"
              letterSpacing="-0.44px"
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
