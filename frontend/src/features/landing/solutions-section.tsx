import { Section } from "@/components/layout/section";
import { GRAIN_TILE, SECTION_TITLE } from "@/components/site/site-styles";
import { usePrefersReducedMotion } from "@/shared/utils/motion";
import { Box, chakra, Image, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SOLUTIONS = [
  {
    title: "Operational Value Creation",
    photo: "value-creation",
    position: "62% center",
    focus: "39% 26%",
  },
  {
    title: "Portfolio Management",
    photo: "portfolio-management",
    focus: "32% 57%",
  },
  {
    title: "Investor Relations",
    photo: "investor-relations",
    focus: "47% 50%",
  },
  {
    title: "Legal & Compliance",
    photo: "legal-compliance",
    position: "center 55%",
    focus: "53% 42%",
  },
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
        <Text
          as="h2"
          {...SECTION_TITLE}
          maxW="full"
          textWrap="nowrap"
          fontSize={{ base: "clamp(15px, 5vw, 32px)", lg: "40px" }}
          color="site.fg.strong"
        >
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
        {SOLUTIONS.map(({ title, photo, position, focus }) => (
          <Box
            as="li"
            key={photo}
            position="relative"
            overflow="hidden"
            borderRadius="10px"
            bg="site.fg.strong"
            flex="none"
            w="min(92%, clamp(330px, 34vw, 480px))"
            aspectRatio={1}
            scrollSnapAlign="start"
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
              pt="96px"
              px="24px"
              pb="24px"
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
        ))}
      </chakra.ul>
    </Section>
  );
};
