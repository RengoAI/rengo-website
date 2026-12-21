import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { INTRO_MIN_H, NAV_H } from "@/components/site/site-constants";
import { PagePhoto } from "@/components/site/photo-finish";
import { photos } from "@/components/site/photos";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { OPEN_ROLES } from "@/features/careers/open-roles";
import "@/components/site/editorial.css";
import { Box, chakra } from "@chakra-ui/react";
import { Link } from "react-router";
import "./careers.css";

const revealWords = (line: string, start: number) =>
  line.split(" ").map((word, index) => {
    const from = start + index * 3;
    return (
      <span
        key={word}
        style={{ animationRange: `cover ${from}% cover ${from + 18}%` }}
      >
        {index > 0 && " "}
        {word}
      </span>
    );
  });

export const CareersPage = () => (
  <Box bg="site.bg.page">
    <SiteNav />
    <Box as="main" id="main">
      <div className="careers">
        <header className="page-intro">
          <chakra.h1 textStyle="site.page">Careers at Rengo AI</chakra.h1>
          <PagePhoto photo={photos.newYork} fetchPriority="high" />
        </header>
        <Section className="careers-statement" minH={INTRO_MIN_H}>
          <chakra.h2 textStyle="site.feature">
            <span>{revealWords("We’re a team of builders", 0)}</span>
            <span>{revealWords("From world-class engineering teams", 15)}</span>
          </chakra.h2>
        </Section>
        <Box
          as="section"
          className="careers-roles"
          id="open-roles"
          scrollMarginTop={`${NAV_H + 40}px`}
        >
          <chakra.h2 textStyle="site.listingSection">Open roles</chakra.h2>
          <ul>
            {OPEN_ROLES.map((role) => (
              <li key={role.id}>
                <Link
                  to={rootRoute({}).careers({}).role({ roleId: role.id }).$}
                  className="careers-role"
                >
                  <chakra.h3 textStyle="site.subheading">{role.team}</chakra.h3>
                  <chakra.p
                    textStyle="body.md"
                    fontWeight={350}
                    lineHeight="22px"
                    color="site.fg"
                  >
                    {role.summary}
                  </chakra.p>
                  <PagePhoto photo={role.image} loading="lazy" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="careers-contact">
            <chakra.h2 textStyle="site.listingSection">Join us</chakra.h2>
            <div>
              <a href="mailto:careers@rengoai.com">careers@rengoai.com</a>
              <Link to={rootRoute({}).legal({}).privacyPolicy({}).$}>
                Privacy Policy
              </Link>
            </div>
          </div>
        </Box>
      </div>
    </Box>
    <SiteFooter />
  </Box>
);
