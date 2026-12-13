import { rootRoute } from "@/app/app-routes";
import { Section } from "@/components/layout/section";
import { BookingBand } from "@/components/site/booking-band";
import { INTRO_MIN_H, NAV_H } from "@/components/site/site-constants";
import { SoftFocusPhoto } from "@/components/site/photo-finish";
import { photos } from "@/components/site/photos";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { OPEN_ROLES } from "@/features/careers/open-roles";
import "@fontsource-variable/inter";
import "@/components/site/editorial.css";
import { Box } from "@chakra-ui/react";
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
  <Box bg="white">
    <SiteNav />
    <Box as="main" id="main">
      <div className="careers">
        <header className="careers-intro">
          <h1>Careers at Rengo AI</h1>
          <SoftFocusPhoto photo={photos.newYork} fetchPriority="high" />
        </header>
        <Section className="careers-statement" minH={INTRO_MIN_H}>
          <h2>
            <span>{revealWords("We’re a team of builders", 0)}</span>
            <span>{revealWords("From world-class engineering teams", 15)}</span>
          </h2>
        </Section>
        <Box
          as="section"
          className="careers-roles"
          id="open-roles"
          scrollMarginTop={`${NAV_H + 40}px`}
        >
          <h2>Open roles</h2>
          <ul>
            {OPEN_ROLES.map((role) => (
              <li key={role.id}>
                <Link
                  to={rootRoute({}).careers({}).role({ roleId: role.id }).$}
                  className="careers-role"
                >
                  <h3>{role.team}</h3>
                  <p>{role.summary}</p>
                  <SoftFocusPhoto photo={role.image} loading="lazy" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="careers-contact">
            <h2>Join us</h2>
            <div>
              <a href="mailto:careers@rengoai.com">careers@rengoai.com</a>
              <Link to={rootRoute({}).legal({}).privacyPolicy({}).$}>
                Privacy Policy
              </Link>
            </div>
          </div>
        </Box>
      </div>
      <BookingBand />
    </Box>
    <SiteFooter />
  </Box>
);
