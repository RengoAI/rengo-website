import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { Logo } from "@/components/logo/logo";
import { BookingBand } from "@/components/site/booking-band";
import { INK_BG } from "@/components/site/site-constants";
import { hoverFade } from "@/components/site/site-styles";
import { Box, chakra, Text } from "@chakra-ui/react";
import { Link } from "react-router";

const RouterLink = chakra(Link);
const platform = rootRoute({}).platform({}).$;

const GROUPS = [
  {
    title: "Platform",
    links: [
      { label: "Data Intelligence Platform", to: platform },
      { label: "Applied AI", to: platform + "#how-we-work" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Careers", to: rootRoute({}).careers({}).$ },
      { label: "Blog", to: rootRoute({}).blog({}).$ },
    ],
  },
  {
    title: "Legal",
    links: [
      {
        label: "Privacy Policy",
        to: rootRoute({}).legal({}).privacyPolicy({}).$,
      },
      {
        label: "Terms of Service",
        to: rootRoute({}).legal({}).termsOfService({}).$,
      },
    ],
  },
];

const FooterLinks = () => (
  <Section
    as="div"
    data-nav-dark=""
    rhythm="none"
    py={{ base: "40px", md: "64px" }}
    bg={INK_BG}
    color="white"
  >
    <Box
      display="grid"
      gridTemplateColumns={{ md: "1fr 2fr" }}
      gridTemplateRows={{ md: "1fr 36px" }}
      columnGap={{ base: "32px", lg: "64px" }}
      rowGap={{ base: "32px", md: 0 }}
    >
      <RouterLink
        to={rootRoute({}).$}
        aria-label="Rengo AI home"
        justifySelf="start"
        alignSelf="start"
      >
        <Logo color="white" />
      </RouterLink>
      <chakra.nav
        gridColumn={{ md: 2 }}
        gridRow={{ md: "1 / 3" }}
        aria-label="Footer"
        display="grid"
        gridTemplateColumns={{ base: "repeat(2, 1fr)", md: "1.45fr 1fr 1fr" }}
        gap={{ base: "24px", lg: "40px" }}
      >
        {GROUPS.map(({ title, links }) => (
          <Box
            key={title}
            gridColumn={
              title === "Platform" ? { base: "1 / -1", md: "auto" } : undefined
            }
          >
            <Text
              as="h2"
              fontFamily="body"
              fontWeight={400}
              fontSize="14px"
              color="whiteAlpha.700"
              mb="8px"
            >
              {title}
            </Text>
            <chakra.ul listStyleType="none">
              {links.map(({ label, to }) => (
                <chakra.li key={label}>
                  <RouterLink
                    to={to}
                    display="inline-flex"
                    alignItems="center"
                    minH={{ base: "44px", md: "36px" }}
                    fontSize="14px"
                    lineHeight="1.4"
                    color="white"
                    {...hoverFade}
                  >
                    {label}
                  </RouterLink>
                </chakra.li>
              ))}
            </chakra.ul>
          </Box>
        ))}
      </chakra.nav>
      <Text
        gridColumn={{ md: 1 }}
        gridRow={{ md: 2 }}
        alignSelf="center"
        fontSize="12px"
        color="whiteAlpha.700"
      >
        © 2026 Rengo AI, Inc.
      </Text>
    </Box>
  </Section>
);

/** Every page's close: the dark call to action, unless the page brings its
 * own, then the links. */
export const SiteFooter = ({ outro = true }: { outro?: boolean }) => (
  <footer>
    {outro && <BookingBand />}
    <FooterLinks />
  </footer>
);
